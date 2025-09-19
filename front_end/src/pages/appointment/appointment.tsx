import Header from "../../components/Header/Header.jsx";
import "./appointment.css";
import { BiPhoneCall } from "react-icons/bi";
import { useState } from "react";
import DateRangeInput from "../../components/DateRangeInput.jsx";
export default function Appointment() {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  return (
    <div>
      <Header></Header>
      <div className="container__content--appointment">
        <div className="content__banner--appointment"></div>

        {/* Start Form Book AppointMent */}
        <div className="content--form--appointment">
          <div
            className="layout__content--submit--form--appointment  w-[100%-155px] h-[150px] pt-[25px] pb-[10px] pl-[22px] pr-[17px]"
            style={{ display: "flex", flexDirection: "row" }}>
            <div className=" flex flex-col">
              <h1 className="form__title " style={{ textAlign: "center" }}>
                Bạn cần đặt lịch hiến máu vào thời gian nào ?
              </h1>
              <DateRangeInput />
            </div>
            <div className="btn_search">
              <p>Tìm kiếm</p>
            </div>
          </div>
          {/* End Form Book AppointMent */}
        </div>
      </div>

      <div className="container__content--map">
        <div className="content__img--map"></div>
      </div>
    </div>
  );
}
