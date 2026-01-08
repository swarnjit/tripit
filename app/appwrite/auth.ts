import { ID, OAuthProvider, Query } from "appwrite";
import { account, appwriteConfig, database } from "./client";
import { redirect } from "react-router";

/**
 * Fetch an existing user by Appwrite account ID.
 *
 * @param id - Appwrite account ID to query for.
 * @returns The user document if found, otherwise null.
 */
export const getExistingUser = async (id: string) => {
  try {
    const { documents, total } = await database.listDocuments({
      databaseId: appwriteConfig.databaseId,
      collectionId: appwriteConfig.userTableId,
      queries: [Query.equal("accountId", id)],
    });
    return total > 0 ? documents[0] : null;
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
};

/**
 * Initiate Google OAuth2 login flow using Appwrite.
 *
 * Starts an OAuth session with the Google provider; errors are logged.
 */
export const loginWithGoogle = async () => {
  try {
    account.createOAuth2Session({ provider: OAuthProvider.Google });
  } catch (error) {
    console.log("Error", error);
  }
};

/**
 * Retrieve the currently authenticated user's profile and corresponding DB document.
 *
 * If no authenticated account is available, this redirects to "/sign-in".
 * @returns The user document if found, otherwise redirects or null on error.
 */
export const getUser = async () => {
  try {
    const user = await account.get();
    if (!user) return redirect("/sign-in");

    const { documents } = await database.listDocuments({
      databaseId: appwriteConfig.databaseId,
      collectionId: appwriteConfig.userTableId,
      queries: [
        Query.equal("accountId", user.$id),
        Query.select(["name", "email", "imageUrl", "joinedAt", "accountId"]),
      ],
    });

    return documents.length > 0 ? documents[0] : redirect("/sign-in");
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
};

/**
 * Log out the current user by deleting their active session.
 *
 * Errors during session deletion are logged.
 */
export const logoutUser = async () => {
  try {
    await account.deleteSession({
      sessionId: "current",
    });
  } catch (error) {
    console.error("Error during logout:", error);
  }
};

/**
 * Fetch the user's Google profile photo URL using the provided access token.
 *
 * @param accessToken - OAuth provider access token.
 * @returns The first photo URL or null if unavailable.
 */
export const getGooglePicture = async (accessToken: string) => {
  try {
    const response = await fetch(import.meta.env.VITE_GOOGLE_PICTURE_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    if (!response.ok) {
      console.log("Error getting photos from google");
    }
    const { photos } = await response.json();
    return photos?.[0].url || null;
  } catch (error) {
    console.log("Error", error);
  }
};

/**
 * Create a user document in the database for the currently authenticated account.
 *
 * If available, the user's Google profile picture is fetched and stored.
 */
export const storeUserData = async () => {
  try {
    const user = await account.get();
    if (!user) throw new Error("User not found");

    const { providerAccessToken } =
      (await account.getSession({
        sessionId: "current",
      })) || {};

    const profilePicture = providerAccessToken
      ? await getGooglePicture(providerAccessToken)
      : null;

    const result = await database.createDocument({
      databaseId: appwriteConfig.databaseId as string,
      collectionId: appwriteConfig.userTableId as string,
      documentId: ID.unique(),
      data: {
        accountId: user.$id,
        email: user.email,
        name: user.name,
        imageUrl: profilePicture,
        joinedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.log("Error", error);
  }
};
