import React, { useState } from "react";
import "./login.scss";

import { useNavigate } from "react-router-dom";
import { auth } from "../../auth";

import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";

import airlineLogo from "../../assets/images/Air-Atlanta-Logo.svg";
import ibsLogo from "../../assets/images/ibssoftware-logo.svg";

import { useApi } from "../../components/shared/helper/useAPI";
import { base_Url } from "../../env";
import { AUTHENTICATE_URL } from "../../constants";

const Login: React.FC = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState<string>("");

  const navigate = useNavigate();

  // Use the custom login hook
  const { callApi } = useApi();

  const handleLogin = async () => {
    if (userName.trim()) {
      const loginResult = await callApi(`${base_Url}${AUTHENTICATE_URL}`, {
        method: "POST",
        body: { username: userName, password: password },
      });

      if (loginResult && loginResult?.status) {
        auth.login(() => navigate("/upload"));
      } else {
        alert("Invalid user name or Password");
      }
    } else {
      alert("Please enter user name");
    }
  };

  return (
    <section className="login">
      <div className="login__details w-full">
        <div className="login__card">
          <div className="login__left flex flex-col gap-4 w-full">
            <div>
              <h1 className="m-0">MRO-Gen AI</h1>
              <p>Smart Manuals</p>
            </div>
            <img src={airlineLogo} className="login__logo" alt="Air Atlanta" />
            <Button label="Login with SSO" outlined />
            <div className="login__or">OR</div>
          </div>
          <div className="login__right flex flex-col gap-4 w-full">
            <div>
              <label htmlFor="userName" className="sr-only">
                UserName
              </label>
              <InputText
                id="userName"
                placeholder="User name"
                value={userName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setUserName(e.target.value)
                }
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <Password
                id="password"
                placeholder="Password"
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setPassword(e.target.value)
                }
                feedback={false}
              />
            </div>
            <div className="flex justify-end">
              <Button label="Forgot Password?" link />
            </div>
            <Button label="Login" onClick={handleLogin} />
          </div>
        </div>
        <div className="login__footer flex items-center justify-between">
          © 2025. IBS Software. All Rights Reserved{" "}
          <img src={ibsLogo} className="login__ibslogo" alt="IBS Software" />
        </div>
      </div>
    </section>
  );
};

export default Login;
