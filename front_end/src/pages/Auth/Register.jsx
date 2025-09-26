import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import DonorForm from "../Form/DonorForm";
import HospitalForm from "../Form/HospitalForm";
import OrganizationForm from "../Form/OrganizationForm";
import { RiH2 } from "react-icons/ri";

const Register = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("donor");
  const [account, setAccount] = useState({
    userName: "",
    password: "",
    passwordconfirm: "",
    email: "",
  });
  //check nhập mật khẩu và mật khẩu xác nhận
  const showPwdItem =
    account.password.length > 0 && account.passwordconfirm.length > 0;
  //check mật khẩu hợp lệ
  const longEnough = account.password.length >= 8;
  const match = account.password === account.passwordconfirm;
  const pwdOk = longEnough && match;
  const pwdMsg = !longEnough
    ? "At least 8 characters required"
    : !match
    ? "Passwords do not match"
    : "Passwords match";
  // đặt ở đầu component (trước return)
  const STEP_TITLES = [
    "Tạo tài khoản ", // step = 1
    "Xác thực email", // step = 2
    "Nhập thông tin cá nhân ", // step = 3
    "", // step = 4
  ];

  // Lấy tiêu đề hiện tại theo step, có bảo vệ ngoài phạm vi
  const heading =
    STEP_TITLES[Math.min(Math.max(step - 1, 0), STEP_TITLES.length - 1)];

  const [details, setDetails] = useState({});
  const [available, setAvailable] = useState(null);
  const nextStep = async () => {
    if (step === 1) {
      const ok = await sendCode();
      if (ok) setStep(2); // chỉ qua bước 2 khi gửi mã thành công

      return;
    }
    setStep((s) => s + 1);
  };

  const sendCode = async () => {
    try {
      const email = (account.email || "").trim();
      if (!email) {
        alert("Vui lòng nhập email trước khi gửi mã xác thực");
        return false; // <-- QUAN TRỌNG
      }

      const res = await fetch("http://localhost:5000/api/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok && data.ok) {
        alert(" Đã gửi mã xác thực tới email của bạn");
        return true; // <-- QUAN TRỌNG
      } else {
        alert(` Lỗi: ${data.message || "Không gửi được mã"}`);
        return false; // <-- QUAN TRỌNG
      }
    } catch (err) {
      console.error(err);
      alert("Có lỗi khi gửi mã, thử lại sau");
      return false; // <-- QUAN TRỌNG
    }
  };

  const checkUser = async () => {
    const u = account.userName?.trim(); // <-- đúng key
    if (u && u.length > 0) {
      const res = await fetch(
        `http://localhost:5000/api/check-username?userName=${encodeURIComponent(
          u
        )}`
      );
      const data = await res.json(); // data = { exists: true/false }
      setAvailable(!data.exists);
    } else {
      setAvailable(null); // không hiện icon khi trống
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...account, role, details }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("Đăng ký thành công!");
      setStep(4);
    } else {
      alert(`Lỗi: ${data.message}`);
    }
  };
  const verifyEmail = async () => {
    const email = (account.email || "").trim().toLowerCase();
    if (otp.length !== OTP_LENGTH) {
      alert("Vui lòng nhập đủ 4 số");
      return false;
    }
    try {
      const res = await fetch("http://localhost:5000/api/verify-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: otp }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStep(3);
        return true;
      } else {
        return false;
      }
    } catch (err) {
      console.error(err);
      alert("Có lỗi khi xác minh, thử lại sau");
      return false;
    }
  };

  const OTP_LENGTH = 4;

  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(""));
  const inputsRef = useRef([]);

  const focusIndex = (i) => {
    const el = inputsRef.current[i];
    if (el) el.focus();
  };

  const setDigit = (i, val) => {
    setOtpDigits((prev) => {
      const next = [...prev];
      next[i] = val;
      return next;
    });
  };

  const handleChange = (i) => (e) => {
    const raw = e.target.value;
    const digit = raw.replace(/\D/g, "").slice(0, 1); // chỉ 1 ký tự số
    setDigit(i, digit);
    if (digit && i < OTP_LENGTH - 1) focusIndex(i + 1);
  };

  const handleKeyDown = (i) => (e) => {
    const { key } = e;

    // Backspace trên ô rỗng -> lùi về ô trước
    if (key === "Backspace" && !otpDigits[i] && i > 0) {
      e.preventDefault();
      setDigit(i - 1, "");
      focusIndex(i - 1);
    }

    // Trái/Phải để di chuyển
    if (key === "ArrowLeft" && i > 0) {
      e.preventDefault();
      focusIndex(i - 1);
    }
    if (key === "ArrowRight" && i < OTP_LENGTH - 1) {
      e.preventDefault();
      focusIndex(i + 1);
    }
  };

  const handlePaste = (i) => (e) => {
    const text = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!text) return;
    e.preventDefault();
    const chars = text.split("");
    setOtpDigits((prev) => {
      const next = [...prev];
      for (let k = 0; k < chars.length && i + k < OTP_LENGTH; k++) {
        next[i + k] = chars[k];
      }
      return next;
    });
    // focus vào ô cuối cùng đã điền
    const last = Math.min(i + text.length - 1, OTP_LENGTH - 1);
    focusIndex(last);
  };

  const otp = otpDigits.join("");

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-gray-100">
      <div className=" max-w-xl mx-auto mt-10 bg-white shadow py-8 px-12 rounded-md">
        {/*heading*/}
        <div>
          <ul className="steps steps-horizontal">
            <li className={`step ${step >= 1 ? "step-success" : ""}`}>
              Tạo tài khoản
            </li>
            <li className={`step ${step >= 2 ? "step-success" : ""}`}>
              Xác thực Email
            </li>
            <li className={`step ${step >= 3 ? "step-success" : ""}`}>
              Nhập thông tin cá nhân
            </li>
            <li className={`step ${step >= 4 ? "step-success" : ""}`}>
              Hoàn thành
            </li>
          </ul>
          <p className="text-[37px] font-bold mb-4 text-center">{heading}</p>
        </div>
        {/*step1*/}
        {step === 1 && (
          <div id="step1">
            {/* Chọn role */}
            <label className="px-1 text-sm text-gray-600">Chọn vai trò</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none">
              <option value="donor"> Người hiến máu</option>
              <option value="hospital">Bệnh viện</option>
              <option value="organization"> Tổ chức</option>
            </select>

            {/* username */}
            <div class="py-1">
              <span class="px-1 text-sm text-gray-600">Tên đăng nhập </span>
              <div className="relative w-full">
                <input
                  placeholder=""
                  type="text"
                  value={account.userName}
                  onChange={(e) =>
                    setAccount((prev) => ({
                      ...prev,
                      userName: e.target.value,
                    }))
                  }
                  onBlur={checkUser}
                  required
                  className={`text-md block px-3 py-2 pr-10 rounded-lg w-full bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none`}
                />

                {/* Icon check / X bên trong input */}
                {available !== null && (
                  <span className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    {available ? (
                      // Icon check
                      <svg
                        className="w-5 h-5 text-green-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      // Icon X
                      <svg
                        className="w-5 h-5 text-red-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    )}
                  </span>
                )}
              </div>
            </div>
            {/* email number */}
            <div className="py-1">
              <span className="px-1 text-sm text-gray-600">Email</span>
              <div className="relative">
                {/* Icon email (phong bì) bên trái */}
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4"
                    aria-hidden="true">
                    {/* Heroicons solid: envelope */}
                    <path d="M1.5 8.67v8.58A2.25 2.25 0 003.75 19.5h16.5a2.25 2.25 0 002.25-2.25V8.67l-8.807 5.367a3.75 3.75 0 01-3.886 0L1.5 8.67z" />
                    <path d="M22.5 6.75v-.503A2.25 2.25 0 0020.25 4H3.75A2.25 2.25 0 001.5 6.247V6.75l9.443 5.755a2.25 2.25 0 002.114 0L22.5 6.75z" />
                  </svg>
                </div>

                {/* Input email */}
                <input
                  id="emailAddress"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={`pl-10 text-md block px-3 py-2 pr-10 rounded-lg w-full bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none`}
                  required
                  value={account.email}
                  onChange={(e) =>
                    setAccount((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </div>
            </div>

            {/* password */}
            <div class="py-1">
              <span class="px-1 text-sm text-gray-600">Password </span>
              <input
                placeholder=""
                type="password"
                value={account.password}
                class="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
                onChange={(e) =>
                  setAccount({ ...account, password: e.target.value })
                }
                required
              />
            </div>
            <div class="py-1">
              <span class="px-1 text-sm text-gray-600">Password Confirm</span>
              <input
                placeholder=""
                type="password"
                value={account.passwordconfirm}
                class="text-md block px-3 py-2 rounded-lg w-full
                bg-white border-2 border-gray-300 placeholder-gray-600 shadow-md focus:placeholder-gray-500 focus:bg-white focus:border-gray-600 focus:outline-none"
                onChange={(e) =>
                  setAccount({ ...account, passwordconfirm: e.target.value })
                }
              />
            </div>
            {/*notify*/}
            <div class="flex justify-start mt-3 ml-4 p-1">
              <ul>
                {showPwdItem && (
                  <li className="flex items-center py-1">
                    <div
                      className={`rounded-full p-1 fill-current ${
                        pwdOk
                          ? "bg-green-200 text-green-700"
                          : "bg-red-200 text-red-700"
                      }`}>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor">
                        {pwdOk ? (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 13l4 4L19 7"
                          />
                        ) : (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M6 18L18 6M6 6l12 12"
                          />
                        )}
                      </svg>
                    </div>

                    <span
                      className={`font-medium text-sm ml-3 ${
                        pwdOk ? "text-green-700" : "text-red-700"
                      }`}>
                      {pwdMsg}
                    </span>
                  </li>
                )}
                <li className="flex items-center py-1">
                  <div
                    className={`rounded-full p-1 fill-current ${
                      account.password.length > 7
                        ? "bg-green-200 text-green-700"
                        : "bg-red-200 text-red-700"
                    }`}>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor">
                      {account.password.length > 7 ? (
                        // Check icon
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        />
                      ) : (
                        // X icon
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      )}
                    </svg>
                  </div>

                  <span
                    className={`font-medium text-sm ml-3 ${
                      account.password.length > 7
                        ? "text-green-700"
                        : "text-red-700"
                    }`}>
                    {account.password.length > 7
                      ? "The minimum length is reached"
                      : "At least 8 characters required"}
                  </span>
                </li>
                {available === false && (
                  <li className="flex items-center py-1">
                    <div className="rounded-full p-1 fill-current bg-red-200 text-red-700">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor">
                        {/* Icon X */}
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </div>

                    <span className="font-medium text-sm ml-3 text-red-700">
                      Username đã tồn tại
                    </span>
                  </li>
                )}
              </ul>
            </div>
            <div className="flex justify-end">
              <button
                className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl mt-5"
                style={{ backgroundColor: "#356efc", color: "white" }}
                onClick={nextStep}
                type="submit">
                <span class="mr-[0.5px]">Next</span>
                <svg
                  class="w-5 ml-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    fill-rule="evenodd"
                    d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                    clip-rule="evenodd"></path>
                </svg>
              </button>
            </div>
          </div>
        )}
        {/*step2*/}
        {step === 2 && (
          <div className="relative bg-white  pb-9  mx-auto w-full max-w-lg rounded-2xl">
            <div className="flex flex-row text-sm font-medium text-gray-400 justify-center mb-5 mt-10">
              <p>We have sent a code to your email ba**@dipainhouse.com</p>
            </div>
            <div>
              <div>
                <div className="flex flex-col space-y-16">
                  <div className="flex flex-row items-center justify-between mx-auto w-full max-w-xs">
                    {otpDigits.map((val, i) => (
                      <div className="w-16 h-16" key={i}>
                        <input
                          ref={(el) => (inputsRef.current[i] = el)}
                          className="w-full h-full flex flex-col items-center justify-center text-center px-5 outline-none rounded-xl border border-gray-200 text-lg bg-white focus:bg-gray-50 focus:ring-1 ring-blue-700"
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          value={val}
                          onChange={handleChange(i)}
                          onKeyDown={handleKeyDown(i)}
                          onPaste={handlePaste(i)}
                          maxLength={1}
                          aria-label={`OTP digit ${i + 1}`}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col space-y-5">
                    <div>
                      <button
                        className="flex flex-row items-center justify-center text-center w-full border rounded-xl outline-none py-5 shadow-sm"
                        style={{ backgroundColor: "#356efc", color: "white" }}
                        onClick={verifyEmail}>
                        Verify Account
                      </button>
                    </div>

                    <div className="flex flex-row items-center justify-center text-center text-sm font-medium space-x-1 text-gray-500">
                      <p>Didn't recieve code?</p>{" "}
                      <a
                        className="flex flex-row items-center text-blue-600"
                        href="http://"
                        target="_blank"
                        rel="noopener noreferrer">
                        Resend
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        {/*step3*/}
        {step === 3 && (
          <div id="step3" className="space-y-6">
            {role === "donor" && (
              <DonorForm
                details={details}
                setDetails={setDetails}
                onBack={() => setStep(2)}
                // onSubmit={handleSubmit} // gọi API /api/register
              />
            )}

            {role === "hospital" && (
              <HospitalForm
                details={details}
                setDetails={setDetails}
                onBack={() => setStep(2)}
                // onSubmit={handleSubmit}
              />
            )}

            {role === "organization" && (
              <OrganizationForm
                details={details}
                setDetails={setDetails}
                onBack={() => setStep(2)}
                // onSubmit={handleSubmit}
              />
            )}
            <div className="flex justify-end">
              <button
                className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl mt-5"
                style={{ backgroundColor: "#356efc", color: "white" }}
                onClick={handleSubmit}
                type="submit">
                <span class="mr-[0.5px]">Tạo tài khoản</span>
              </button>
            </div>
          </div>
        )}
        {/*step4*/}
        {step === 4 && (
          <div class="congratulation-area text-center mt-5">
            <div class="container">
              <div class="congratulation-wrapper">
                <div class="congratulation-contents center-text">
                  <div class="congratulation-contents-icon">
                    <i class="fas fa-check"></i>
                  </div>
                  <h4 class="congratulation-contents-title">
                    {" "}
                    Congratulations!{" "}
                  </h4>
                  <p class="congratulation-contents-para">
                    {" "}
                    Your account is ready to submit proposals and get work.{" "}
                  </p>
                  <div className="flex justify-center">
                    <button
                      className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl  mt-10"
                      onClick={() => navigate("/")}
                      style={{
                        backgroundColor: "#356efc",
                        color: "white",
                        borderRadius: "calc(infinity * 1px)",
                      }}>
                      <span class="mr-[0.5px]">Go to home</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Register;
