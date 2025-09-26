-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th9 19, 2025 lúc 12:42 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `donor_system`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `account`
--

CREATE TABLE `account` (
  `userName` varchar(100) NOT NULL,
  `passWord` varchar(100) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `status` enum('active','inactive') NOT NULL DEFAULT 'active',
  `accountID` char(6) NOT NULL,
  `role` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `account`
--

INSERT INTO `account` (`userName`, `passWord`, `email`, `status`, `accountID`, `role`) VALUES
('Ngan Hang Mau Trung Uong', '$2b$10$rum/N3SQ037FrSs.iPMASOp.wX.dv7oIkx7XBg6RxmMJTmuGs3Wh2', 'bloodbank@bbvn.vn', 'inactive', 'bb0001', 'bloodbank'),
('hongphuc', '$2b$10$oEVrj6eQFWnevfeIZtrQNOjDPjC8aZuouKNk8GpORZK2Degocpnba', NULL, 'inactive', 'dn0001', 'donor'),
('hongphuc01', '$2b$10$Ap0W.y0ZR06JBtG3jy3uZ.MQpTEOCBDEzZkl2Q/5suX8Muc6QMk8i', NULL, 'inactive', 'dn0002', 'donor'),
('Xuân Quỳnh', '$2b$10$u.V/cpClj8tuKlUMuxCtF.XlFANJ72p51sUiBtr1Bk9OBsB.dBeuy', NULL, 'inactive', 'dn0003', 'donor'),
('Như Quỳnh ', '$2b$10$zLN51t0Fc7YSJk4xdQzrd.VjgW94LsKwLDr7cidrGI1LFH.uzbu2K', NULL, 'active', 'dn0004', 'donor'),
('Nguyễn Thành Nam ', '$2b$10$CQ32ad67xuY4quxHBZG5g.3b90hYVWB.iIQkJZ2Mnk.mS75WnYNsG', NULL, 'active', 'dn0005', 'donor'),
('Le Van An', '$2b$10$En0826pBNJ9g3FHLHUr.tOzJhhEoMmv9MqpkYqjaGUASGaQAtS0Km', 'anlv@example.com', 'active', 'dn0006', 'donor'),
('Tran Thi Binh', '$2b$10$9BafzZwsLyP9yBH5DPZH5eI4hWTtaBCy.cyJQ1ZMv0HbV0JAUI6wC', 'binhtt@example.com', 'active', 'dn0007', 'donor'),
('Benh Vien Cho Ray', '$2b$10$8wnVHEqqWLsLoQ9v13TWeemvRNxwUYxGeeno4lPDOV5yXVuJnJb/S', 'crray@hospital.vn', 'active', 'hs0001', 'hospital'),
('Hoi Chu Thap Do VN', '$2b$10$tnn5m9I0E5WXZAPMD.GNseRt.Z6IFR8tyYeDByhn5n/MY87eV.MxC', 'redcross@org.vn', 'active', 'or0001', 'organization');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `blood_bank`
--

CREATE TABLE `blood_bank` (
  `bankID` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `contactPerson` varchar(100) DEFAULT NULL,
  `accountID` char(6) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `blood_bank`
--

INSERT INTO `blood_bank` (`bankID`, `name`, `address`, `phone`, `contactPerson`, `accountID`) VALUES
(1, 'Ngân hàng máu Trung ương', '78 Giải Phóng, Đống Đa, Hà Nội', '02438688123', 'Tran Van Hung', 'bb0001');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `blood_collection_request`
--

CREATE TABLE `blood_collection_request` (
  `collectionID` int(11) NOT NULL,
  `status` enum('pending','completed') DEFAULT 'pending',
  `requestDate` date DEFAULT NULL,
  `orgID` int(11) DEFAULT NULL,
  `bankID` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `blood_component`
--

CREATE TABLE `blood_component` (
  `componentID` int(11) NOT NULL,
  `typeComponent` varchar(50) DEFAULT NULL,
  `volume` float DEFAULT NULL,
  `expiryDate` date DEFAULT NULL,
  `status` enum('available','used','expired') DEFAULT 'available',
  `unitID` int(11) DEFAULT NULL,
  `bankID` int(11) DEFAULT NULL,
  `recipientInfo` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `blood_unit`
--

CREATE TABLE `blood_unit` (
  `unitID` int(11) NOT NULL,
  `volume` float DEFAULT NULL,
  `status` enum('available','used','expired') NOT NULL DEFAULT 'available',
  `expiryDate` date DEFAULT NULL,
  `donorID` int(11) DEFAULT NULL,
  `blood_type` varchar(3) DEFAULT NULL,
  `eventID` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `blood_unit`
--

INSERT INTO `blood_unit` (`unitID`, `volume`, `status`, `expiryDate`, `donorID`, `blood_type`, `eventID`) VALUES
(1, 350, 'available', '2025-12-15', 6, 'A+', 1),
(2, 350, 'available', '2025-12-15', 7, 'B+', 1),
(3, 350, 'available', '2025-12-20', 6, 'A+', 1),
(4, 350, 'available', '2025-12-20', 7, 'B+', 1),
(5, 350, 'available', '2025-09-26', 1, 'A+', 1),
(6, 350, 'available', '2025-09-26', 2, 'B+', 1),
(7, 350, 'available', '2025-09-26', 3, 'O+', 1),
(8, 350, 'available', '2025-10-17', 4, 'AB+', 2),
(9, 350, 'available', '2025-10-17', 5, 'A+', 2),
(10, 350, 'available', '2025-10-17', 6, 'O+', 2),
(11, 350, 'available', '2025-10-17', 7, 'B+', 2),
(12, 350, 'available', '2025-05-22', 1, 'O+', 3),
(13, 350, 'available', '2025-05-22', 2, 'A+', 3),
(14, 350, 'available', '2025-05-22', 3, 'B+', 3),
(15, 350, 'available', '2025-06-01', 4, 'AB+', 4),
(16, 350, 'available', '2025-06-01', 5, 'O+', 4),
(17, 350, 'available', '2025-06-23', 6, 'A+', 5),
(18, 350, 'available', '2025-06-23', 7, 'B+', 5),
(19, 350, 'available', '2025-07-30', 1, 'O+', 6),
(20, 350, 'available', '2025-07-30', 2, 'AB+', 6),
(21, 350, 'available', '2025-07-30', 3, 'A+', 6),
(22, 350, 'available', '2025-09-02', 4, 'B+', 7),
(23, 350, 'available', '2025-09-02', 5, 'O+', 7),
(24, 350, 'available', '2025-09-02', 6, 'A+', 7),
(25, 350, 'available', '2025-10-06', 7, 'AB+', 8),
(26, 350, 'available', '2025-10-06', 1, 'O+', 8);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `donor`
--

CREATE TABLE `donor` (
  `donorID` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `cccd` varchar(20) DEFAULT NULL,
  `dateOfBirth` date DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `bloodType` varchar(5) DEFAULT NULL,
  `height` varchar(10) DEFAULT NULL,
  `weight` float DEFAULT NULL,
  `lastDonationDate` date DEFAULT NULL,
  `rhFactor` varchar(5) DEFAULT NULL,
  `eligibility` varchar(50) DEFAULT NULL,
  `accountID` char(6) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `donor`
--

INSERT INTO `donor` (`donorID`, `name`, `cccd`, `dateOfBirth`, `address`, `bloodType`, `height`, `weight`, `lastDonationDate`, `rhFactor`, `eligibility`, `accountID`) VALUES
(1, 'Từ Thị Hồng Phúc', NULL, '2003-12-10', NULL, 'O', NULL, NULL, NULL, '+', NULL, 'dn0001'),
(2, 'Từ Thị Hồng Phúc ', NULL, '2003-12-10', NULL, 'O', NULL, NULL, NULL, '+', NULL, 'dn0002'),
(3, 'Nguyễn Xuân Quỳnh ', NULL, '2003-12-10', NULL, 'O', NULL, NULL, NULL, '+', NULL, 'dn0003'),
(4, 'Huỳnh Như Quỳnh ', NULL, '2006-06-08', NULL, 'A', NULL, NULL, NULL, '+', NULL, 'dn0004'),
(5, 'Nguyễn Thành Nam ', NULL, '2003-12-02', NULL, 'O', NULL, NULL, NULL, '+', NULL, 'dn0005'),
(6, 'Le Van An', '079123456789', '1998-05-12', 'Hà Nội', 'A', '170', 65, '2025-06-15', '+', 'eligible', 'dn0006'),
(7, 'Tran Thi Binh', '079987654321', '2000-09-20', 'TP. Hồ Chí Minh', 'B', '160', 52, '2025-05-22', '+', 'eligible', 'dn0007');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `donor_event`
--

CREATE TABLE `donor_event` (
  `donorID` int(11) NOT NULL,
  `eventID` int(11) NOT NULL,
  `registrationDate` date DEFAULT curdate(),
  `status` enum('registered','attended','cancelled') DEFAULT 'registered'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `event`
--

CREATE TABLE `event` (
  `eventID` int(11) NOT NULL,
  `location` varchar(255) DEFAULT NULL,
  `startDate` date NOT NULL,
  `endDate` date NOT NULL,
  `requiredStaff` int(11) DEFAULT NULL,
  `expectedVolume` int(11) DEFAULT NULL,
  `status` enum('planned','ongoing','completed') DEFAULT 'planned',
  `orgID` int(11) DEFAULT NULL,
  `expectedDonors` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `event`
--

INSERT INTO `event` (`eventID`, `location`, `startDate`, `endDate`, `requiredStaff`, `expectedVolume`, `status`, `orgID`, `expectedDonors`) VALUES
(1, 'Nhà Văn Hóa Thanh Niên, TP.HCM', '2025-08-15', '2025-08-15', 10, 5000, 'completed', 1, 200),
(2, 'Trường Đại học Y Hà Nội', '2025-09-05', '2025-09-05', 12, 6000, 'completed', 1, 250),
(3, 'Nhà Văn Hóa Lao Động, TP.HCM', '2025-04-10', '2025-04-10', 8, 4000, 'completed', 1, 160),
(4, 'Trường Đại học Bách Khoa Hà Nội', '2025-04-20', '2025-04-20', 9, 4500, 'completed', 1, 180),
(5, 'Nhà Thiếu Nhi Đà Nẵng', '2025-05-12', '2025-05-12', 7, 3500, 'completed', 1, 140),
(6, 'Trung tâm Hội nghị Quốc gia, Hà Nội', '2025-06-18', '2025-06-18', 10, 5000, 'completed', 1, 200),
(7, 'Sân Vận Động Mỹ Đình', '2025-07-22', '2025-07-22', 11, 5500, 'completed', 1, 220),
(8, 'Nhà Thiếu Nhi TP.HCM', '2025-08-25', '2025-08-25', 9, 4800, 'completed', 1, 190),
(9, 'Cung Văn Hóa Hữu Nghị Hà Nội', '2025-09-15', '2025-09-15', 12, 6000, 'completed', 1, 250);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `event_staff`
--

CREATE TABLE `event_staff` (
  `eventID` int(11) NOT NULL,
  `staffID` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `hospital`
--

CREATE TABLE `hospital` (
  `hospitalID` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `contactPerson` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `accountID` char(6) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `hospital`
--

INSERT INTO `hospital` (`hospitalID`, `name`, `address`, `contactPerson`, `phone`, `accountID`) VALUES
(1, 'Bệnh viện Chợ Rẫy', '201B Nguyễn Chí Thanh, Q.5, TP.HCM', 'Nguyen Van Khoa', '02838554137', 'hs0001');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `organization`
--

CREATE TABLE `organization` (
  `orgID` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `contactPerson` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `accountID` char(6) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `organization`
--

INSERT INTO `organization` (`orgID`, `name`, `address`, `contactPerson`, `phone`, `accountID`) VALUES
(1, 'Hội Chữ Thập Đỏ Việt Nam', '82 Nguyễn Du, Hà Nội', 'Pham Thi Lan', '02439436235', 'or0001');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `request`
--

CREATE TABLE `request` (
  `requestID` int(11) NOT NULL,
  `componentType` varchar(50) DEFAULT NULL,
  `bloodType` varchar(5) DEFAULT NULL,
  `rhFactor` varchar(5) DEFAULT NULL,
  `volume` float DEFAULT NULL,
  `status` enum('pending','fulfilled','rejected') DEFAULT 'pending',
  `requestDate` date DEFAULT NULL,
  `priorityLevel` enum('low','medium','high') DEFAULT NULL,
  `hospitalID` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `request`
--

INSERT INTO `request` (`requestID`, `componentType`, `bloodType`, `rhFactor`, `volume`, `status`, `requestDate`, `priorityLevel`, `hospitalID`) VALUES
(1, 'Whole Blood', 'A', '+', 350, 'pending', '2025-09-10', 'high', 1),
(2, 'Whole Blood', 'B', '+', 350, 'pending', '2025-09-11', 'medium', 1);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `request_fulfillment`
--

CREATE TABLE `request_fulfillment` (
  `fulfillmentID` int(11) NOT NULL,
  `requestID` int(11) DEFAULT NULL,
  `componentID` int(11) DEFAULT NULL,
  `volumeProvided` float DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `request_fulfillment`
--

INSERT INTO `request_fulfillment` (`fulfillmentID`, `requestID`, `componentID`, `volumeProvided`) VALUES
(1, 1, 1, 350),
(2, 2, 2, 350);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `staff`
--

CREATE TABLE `staff` (
  `staffID` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `cccd` varchar(20) DEFAULT NULL,
  `dateOfBirth` date DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `bankID` int(11) DEFAULT NULL,
  `accountID` char(6) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `account`
--
ALTER TABLE `account`
  ADD PRIMARY KEY (`accountID`);

--
-- Chỉ mục cho bảng `blood_bank`
--
ALTER TABLE `blood_bank`
  ADD PRIMARY KEY (`bankID`),
  ADD UNIQUE KEY `REL_4ca7d222b9d3df3854b521bbb7` (`accountID`);

--
-- Chỉ mục cho bảng `blood_collection_request`
--
ALTER TABLE `blood_collection_request`
  ADD PRIMARY KEY (`collectionID`),
  ADD KEY `FK_BCR_ORG` (`orgID`),
  ADD KEY `FK_BCR_BANK` (`bankID`);

--
-- Chỉ mục cho bảng `blood_component`
--
ALTER TABLE `blood_component`
  ADD PRIMARY KEY (`componentID`),
  ADD KEY `FK_BC_UNIT` (`unitID`),
  ADD KEY `FK_BC_BANK` (`bankID`);

--
-- Chỉ mục cho bảng `blood_unit`
--
ALTER TABLE `blood_unit`
  ADD PRIMARY KEY (`unitID`),
  ADD KEY `FK_BU_DONOR` (`donorID`),
  ADD KEY `FK_BU_EVENT` (`eventID`);

--
-- Chỉ mục cho bảng `donor`
--
ALTER TABLE `donor`
  ADD PRIMARY KEY (`donorID`),
  ADD UNIQUE KEY `REL_85fe9c34561190af20676cc91d` (`accountID`);

--
-- Chỉ mục cho bảng `donor_event`
--
ALTER TABLE `donor_event`
  ADD PRIMARY KEY (`donorID`,`eventID`),
  ADD KEY `FK_DE_EVENT` (`eventID`);

--
-- Chỉ mục cho bảng `event`
--
ALTER TABLE `event`
  ADD PRIMARY KEY (`eventID`),
  ADD KEY `FK_EVENT_ORG` (`orgID`);

--
-- Chỉ mục cho bảng `event_staff`
--
ALTER TABLE `event_staff`
  ADD PRIMARY KEY (`eventID`,`staffID`),
  ADD KEY `FK_ES_STAFF` (`staffID`);

--
-- Chỉ mục cho bảng `hospital`
--
ALTER TABLE `hospital`
  ADD PRIMARY KEY (`hospitalID`),
  ADD UNIQUE KEY `REL_6091e9354a2653231841a1301d` (`accountID`);

--
-- Chỉ mục cho bảng `organization`
--
ALTER TABLE `organization`
  ADD PRIMARY KEY (`orgID`),
  ADD UNIQUE KEY `REL_71f8ed169212a404a7014e24a7` (`accountID`);

--
-- Chỉ mục cho bảng `request`
--
ALTER TABLE `request`
  ADD PRIMARY KEY (`requestID`),
  ADD KEY `FK_REQUEST_HOSPITAL` (`hospitalID`);

--
-- Chỉ mục cho bảng `request_fulfillment`
--
ALTER TABLE `request_fulfillment`
  ADD PRIMARY KEY (`fulfillmentID`),
  ADD KEY `FK_RF_REQUEST` (`requestID`),
  ADD KEY `FK_RF_COMPONENT` (`componentID`);

--
-- Chỉ mục cho bảng `staff`
--
ALTER TABLE `staff`
  ADD PRIMARY KEY (`staffID`),
  ADD UNIQUE KEY `REL_0dde216b03233aaa32d4905f86` (`accountID`),
  ADD KEY `FK_5ce8b3c07f22b2ebcb311071731` (`bankID`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `blood_bank`
--
ALTER TABLE `blood_bank`
  MODIFY `bankID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT cho bảng `blood_collection_request`
--
ALTER TABLE `blood_collection_request`
  MODIFY `collectionID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `blood_component`
--
ALTER TABLE `blood_component`
  MODIFY `componentID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `blood_unit`
--
ALTER TABLE `blood_unit`
  MODIFY `unitID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT cho bảng `donor`
--
ALTER TABLE `donor`
  MODIFY `donorID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT cho bảng `event`
--
ALTER TABLE `event`
  MODIFY `eventID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT cho bảng `hospital`
--
ALTER TABLE `hospital`
  MODIFY `hospitalID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT cho bảng `organization`
--
ALTER TABLE `organization`
  MODIFY `orgID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT cho bảng `request`
--
ALTER TABLE `request`
  MODIFY `requestID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT cho bảng `request_fulfillment`
--
ALTER TABLE `request_fulfillment`
  MODIFY `fulfillmentID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT cho bảng `staff`
--
ALTER TABLE `staff`
  MODIFY `staffID` int(11) NOT NULL AUTO_INCREMENT;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `blood_bank`
--
ALTER TABLE `blood_bank`
  ADD CONSTRAINT `FK_4ca7d222b9d3df3854b521bbb74` FOREIGN KEY (`accountID`) REFERENCES `account` (`accountID`) ON DELETE SET NULL ON UPDATE NO ACTION;

--
-- Các ràng buộc cho bảng `blood_collection_request`
--
ALTER TABLE `blood_collection_request`
  ADD CONSTRAINT `FK_BCR_BANK` FOREIGN KEY (`bankID`) REFERENCES `blood_bank` (`bankID`),
  ADD CONSTRAINT `FK_BCR_ORG` FOREIGN KEY (`orgID`) REFERENCES `organization` (`orgID`);

--
-- Các ràng buộc cho bảng `blood_component`
--
ALTER TABLE `blood_component`
  ADD CONSTRAINT `FK_BC_BANK` FOREIGN KEY (`bankID`) REFERENCES `blood_bank` (`bankID`),
  ADD CONSTRAINT `FK_BC_UNIT` FOREIGN KEY (`unitID`) REFERENCES `blood_unit` (`unitID`);

--
-- Các ràng buộc cho bảng `blood_unit`
--
ALTER TABLE `blood_unit`
  ADD CONSTRAINT `FK_BU_EVENT` FOREIGN KEY (`eventID`) REFERENCES `event` (`eventID`),
  ADD CONSTRAINT `FK_f8fded2d62bbd3c53304b9821ce` FOREIGN KEY (`donorID`) REFERENCES `donor` (`donorID`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Các ràng buộc cho bảng `donor`
--
ALTER TABLE `donor`
  ADD CONSTRAINT `FK_85fe9c34561190af20676cc91d7` FOREIGN KEY (`accountID`) REFERENCES `account` (`accountID`) ON DELETE SET NULL ON UPDATE NO ACTION;

--
-- Các ràng buộc cho bảng `donor_event`
--
ALTER TABLE `donor_event`
  ADD CONSTRAINT `FK_DE_DONOR` FOREIGN KEY (`donorID`) REFERENCES `donor` (`donorID`),
  ADD CONSTRAINT `FK_DE_EVENT` FOREIGN KEY (`eventID`) REFERENCES `event` (`eventID`);

--
-- Các ràng buộc cho bảng `organization`
--
ALTER TABLE `organization`
  ADD CONSTRAINT `FK_71f8ed169212a404a7014e24a7a` FOREIGN KEY (`accountID`) REFERENCES `account` (`accountID`) ON DELETE SET NULL ON UPDATE NO ACTION;

--
-- Các ràng buộc cho bảng `staff`
--
ALTER TABLE `staff`
  ADD CONSTRAINT `FK_0dde216b03233aaa32d4905f86d` FOREIGN KEY (`accountID`) REFERENCES `account` (`accountID`) ON DELETE SET NULL ON UPDATE NO ACTION,
  ADD CONSTRAINT `FK_5ce8b3c07f22b2ebcb311071731` FOREIGN KEY (`bankID`) REFERENCES `blood_bank` (`bankID`) ON DELETE SET NULL ON UPDATE NO ACTION;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
