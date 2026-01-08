import { ButtonComponent } from "@syncfusion/ej2-react-buttons";
import React from "react";

const SignIn = () => {
  return (
    <main className="auth flex flex-row justify-center items-center">
      <section className="max-w-2xl w-2xl h-96 bg-amber-50 rounded-2xl overflow-hidden p-6">
        <div className="w-full h-full">
          <header className="text-center text-3xl mt-10">
            <h1>TripIt</h1>
            <article>
              <p className="text-xl p-18-regular text-gray-100 leading!">
                Sign in using Google Auth
              </p>
            </article>
          </header>
          <div className="flex flex-row justify-center items-center w-full mt-10">
            <ButtonComponent
              type="button"
              iconCss="e-search-icon"
              className="button-class !h-11 !w-full max-w-[200px]"
            >
              <img src="/assets/icons/google.svg" className="" />
              <span>Sign In</span>
            </ButtonComponent>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SignIn;
