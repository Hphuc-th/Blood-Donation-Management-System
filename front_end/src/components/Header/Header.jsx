import Logo from "../../images/Logo.svg";
import { BiPhoneCall } from "react-icons/bi";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { BsClock } from "react-icons/bs";
import { MdOutlineLocationOn } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import "./header.css";

export default function Header() {
  const navigate = useNavigate();

  return (
    <div className="container__header">
      <div className="header__layout">
        <div className="header__headline">
          <img src={Logo} width={125} height={42} alt="Logo" />

          <div className="header__headline--info">
            <div className="header__headline--info--item">
              <BiPhoneCall className="icon__info--item" />
              <div className="header__headline--info--desc">
                <h3>EMERGENCY</h3>
                <h5>(+254) 717 783 146</h5>
              </div>
            </div>

            <div className="header__headline--info--item">
              <BsClock className="icon__info--item" />
              <div className="header__headline--info--desc">
                <h3>WORK HOUR</h3>
                <h5>09:00 - 20:00 Every Day</h5>
              </div>
            </div>

            <div className="header__headline--info--item">
              <MdOutlineLocationOn className="icon__info--item" />
              <div className="header__headline--info--desc">
                <h3>LOCATION</h3>
                <h5>0123 Some Place</h5>
              </div>
            </div>
          </div>
        </div>

        <div className="header__nav">
          <div className="layout__header--nav">
            <ul className="header__list--nav">
              <li>Trang chủ</li>
              <li>Sự kiện</li>
              <li>Tin tức</li>
              <li>Giới thiệu</li>
              <li>Hỏi đáp </li>
            </ul>

            <div className="header__nav--appoinment space-x-3">
              <FaMagnifyingGlass fontSize={30} />
              <button
                className="header__btn--appointment"
                onClick={() => navigate("/login")}
              >
                Login
              </button>

              <button
                className="header__btn--appointment"
                onClick={() => navigate("/register")}
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
