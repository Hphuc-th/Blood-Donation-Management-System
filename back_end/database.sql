
-- 1) Parent tables first
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE `account` (
  `accountID` varchar(6) NOT NULL,
  `userName`  varchar(100) NOT NULL,
  `passWord`  varchar(100) NOT NULL,
  `email`     varchar(100) DEFAULT NULL,
  `role`      varchar(50)  DEFAULT NULL,
  `status`    enum('active','inactive') DEFAULT 'active',
  PRIMARY KEY (`accountID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `blood_bank` (
  `bankID` int(11) NOT NULL AUTO_INCREMENT,
  `name`   varchar(100) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `phone`   varchar(20)  DEFAULT NULL,
  `contactPerson` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`bankID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `organization` (
  `orgID`     int(11) NOT NULL AUTO_INCREMENT,
  `accountID` varchar(6) DEFAULT NULL,   -- NULL-able vì FK dùng ON DELETE SET NULL
  `name`      varchar(100) DEFAULT NULL,
  `address`   varchar(255) DEFAULT NULL,
  `contactPerson` varchar(100) DEFAULT NULL,
  `phone`     varchar(20)  DEFAULT NULL,
  PRIMARY KEY (`orgID`),
  KEY `fk_org_account` (`accountID`),
  CONSTRAINT `fk_org_account`
    FOREIGN KEY (`accountID`) REFERENCES `account` (`accountID`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `hospital` (
  `hospitalID` int(11) NOT NULL AUTO_INCREMENT,
  `accountID`  varchar(6) NOT NULL,
  `name`       varchar(100) DEFAULT NULL,
  `address`    varchar(255) DEFAULT NULL,
  `contactPerson` varchar(100) DEFAULT NULL,
  `phone`      varchar(20)  DEFAULT NULL,
  PRIMARY KEY (`hospitalID`),
  KEY `fk_hospital_account` (`accountID`),
  CONSTRAINT `fk_hospital_account`
    FOREIGN KEY (`accountID`) REFERENCES `account` (`accountID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ─────────────────────────────────────────────────────────────────────────────
-- 2) Staff/Donor (parents for many FKs)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE `staff` (
  `staffID` int(11) NOT NULL AUTO_INCREMENT,
  `name`    varchar(100) DEFAULT NULL,
  `cccd`    varchar(20)  DEFAULT NULL,
  `dateOfBirth` date DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,        -- fixed from 'adress'
  `status`  varchar(50)  DEFAULT NULL,
  `accountID` varchar(6) DEFAULT NULL,
  `bankID` int(11) DEFAULT NULL,
  PRIMARY KEY (`staffID`),
  KEY `FK_STAFF_ACCOUNT` (`accountID`),
  KEY `FK_STAFF_BANK`    (`bankID`),
  CONSTRAINT `FK_STAFF_ACCOUNT` FOREIGN KEY (`accountID`) REFERENCES `account` (`accountID`),
  CONSTRAINT `FK_STAFF_BANK`    FOREIGN KEY (`bankID`)    REFERENCES `blood_bank` (`bankID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `donor` (
  `donorID`  int(11) NOT NULL AUTO_INCREMENT,  -- ✅ auto_increment
  `name`     varchar(100) NOT NULL,
  `cccd`     varchar(20)  DEFAULT NULL,
  `dateOfBirth` date DEFAULT NULL,
  `address`  varchar(255) DEFAULT NULL,        -- fixed from 'adress'
  `bloodType` varchar(5) DEFAULT NULL,
  `height`   varchar(10) DEFAULT NULL,
  `weight`   float DEFAULT NULL,
  `lastDonationDate` date DEFAULT NULL,
  `rhFactor` varchar(5) DEFAULT NULL,
  `eligibility` varchar(50) DEFAULT NULL,
  `accountID` varchar(6) DEFAULT NULL,
  PRIMARY KEY (`donorID`),
  KEY `FK_DONOR_ACCOUNT` (`accountID`),
  CONSTRAINT `FK_DONOR_ACCOUNT` FOREIGN KEY (`accountID`) REFERENCES `account` (`accountID`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ─────────────────────────────────────────────────────────────────────────────
-- 3) Event & requests (depend on organization/hospital)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE `event` (
  `eventID` int(11) NOT NULL AUTO_INCREMENT,
  `location` varchar(255) DEFAULT NULL,
  `startDate` date NOT NULL,
  `endDate`   date NOT NULL,
  `date`      date DEFAULT NULL,
  `requiredStaff`  int(11) DEFAULT NULL,
  `expectedVolume` int(11) DEFAULT NULL,
  `status` enum('planned','ongoing','completed') DEFAULT 'planned',
  `orgID` int(11) DEFAULT NULL,
  `expectedDonors` int(11) DEFAULT 0,
  PRIMARY KEY (`eventID`),
  KEY `FK_EVENT_ORG` (`orgID`),
  CONSTRAINT `FK_EVENT_ORG` FOREIGN KEY (`orgID`) REFERENCES `organization` (`orgID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `blood_collection_request` (
  `collectionID` int(11) NOT NULL AUTO_INCREMENT,
  `status` enum('pending','completed') DEFAULT 'pending',
  `requestDate` date DEFAULT NULL,
  `orgID`  int(11) DEFAULT NULL,
  `bankID` int(11) DEFAULT NULL,
  PRIMARY KEY (`collectionID`),
  KEY `FK_BCR_ORG`  (`orgID`),
  KEY `FK_BCR_BANK` (`bankID`),
  CONSTRAINT `FK_BCR_ORG`  FOREIGN KEY (`orgID`)  REFERENCES `organization` (`orgID`),
  CONSTRAINT `FK_BCR_BANK` FOREIGN KEY (`bankID`) REFERENCES `blood_bank` (`bankID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ─────────────────────────────────────────────────────────────────────────────
-- 4) Units/components (depend on donor/event/collection/bank)
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE `blood_unit` (
  `unitID` int(11) NOT NULL AUTO_INCREMENT,
  `volume` float DEFAULT NULL,
  `status` enum('available','used','expired') DEFAULT 'available',
  `expiryDate` date DEFAULT NULL,
  `eventID` int(11) DEFAULT NULL,
  `donorID` int(11) DEFAULT NULL,         -- now INT matches donor(donorID)
  `collectionID` int(11) DEFAULT NULL,
  PRIMARY KEY (`unitID`),
  KEY `FK_BU_EVENT`     (`eventID`),
  KEY `FK_BU_DONOR`     (`donorID`),
  KEY `FK_BU_COLLECTION`(`collectionID`),
  CONSTRAINT `FK_BU_EVENT`     FOREIGN KEY (`eventID`)     REFERENCES `event` (`eventID`),
  CONSTRAINT `FK_BU_DONOR`     FOREIGN KEY (`donorID`)     REFERENCES `donor` (`donorID`),
  CONSTRAINT `FK_BU_COLLECTION`FOREIGN KEY (`collectionID`)REFERENCES `blood_collection_request` (`collectionID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `blood_component` (
  `componentID` int(11) NOT NULL AUTO_INCREMENT,
  `typeComponent` varchar(50) DEFAULT NULL,
  `volume` float DEFAULT NULL,
  `expiryDate` date DEFAULT NULL,
  `status` enum('available','used','expired') DEFAULT 'available',
  `unitID` int(11) DEFAULT NULL,
  `bankID` int(11) DEFAULT NULL,
  `recipientInfo` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`componentID`),
  KEY `FK_BC_UNIT` (`unitID`),
  KEY `FK_BC_BANK` (`bankID`),
  CONSTRAINT `FK_BC_UNIT` FOREIGN KEY (`unitID`) REFERENCES `blood_unit` (`unitID`),
  CONSTRAINT `FK_BC_BANK` FOREIGN KEY (`bankID`) REFERENCES `blood_bank` (`bankID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ─────────────────────────────────────────────────────────────────────────────
-- 5) Requests & fulfillment
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE `request` (
  `requestID` int(11) NOT NULL AUTO_INCREMENT,
  `componentType` varchar(50) DEFAULT NULL,
  `bloodType` varchar(5) DEFAULT NULL,
  `rhFactor`  varchar(5) DEFAULT NULL,
  `volume` float DEFAULT NULL,
  `status` enum('pending','fulfilled','rejected') DEFAULT 'pending',
  `requestDate` date DEFAULT NULL,
  `priorityLevel` enum('low','medium','high') DEFAULT NULL,
  `hospitalID` int(11) DEFAULT NULL,
  PRIMARY KEY (`requestID`),
  KEY `FK_REQUEST_HOSPITAL` (`hospitalID`),
  CONSTRAINT `FK_REQUEST_HOSPITAL` FOREIGN KEY (`hospitalID`) REFERENCES `hospital` (`hospitalID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `request_fulfillment` (
  `fulfillmentID` int(11) NOT NULL AUTO_INCREMENT,
  `requestID` int(11) DEFAULT NULL,
  `componentID` int(11) DEFAULT NULL,
  `volumeProvided` float DEFAULT NULL,
  PRIMARY KEY (`fulfillmentID`),
  KEY `FK_RF_REQUEST`  (`requestID`),
  KEY `FK_RF_COMPONENT`(`componentID`),
  CONSTRAINT `FK_RF_REQUEST`  FOREIGN KEY (`requestID`)  REFERENCES `request` (`requestID`),
  CONSTRAINT `FK_RF_COMPONENT`FOREIGN KEY (`componentID`) REFERENCES `blood_component` (`componentID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ─────────────────────────────────────────────────────────────────────────────
-- 6) Mapping tables
-- ─────────────────────────────────────────────────────────────────────────────
CREATE TABLE `donor_event` (
  `donorID` int(11) NOT NULL,        -- ✅ INT để khớp donor(donorID)
  `eventID` int(11) NOT NULL,
  `registrationDate` date DEFAULT curdate(),
  `status` enum('registered','attended','cancelled') DEFAULT 'registered',
  PRIMARY KEY (`donorID`,`eventID`),
  KEY `FK_DE_EVENT` (`eventID`),
  CONSTRAINT `FK_DE_DONOR` FOREIGN KEY (`donorID`) REFERENCES `donor` (`donorID`),
  CONSTRAINT `FK_DE_EVENT` FOREIGN KEY (`eventID`) REFERENCES `event` (`eventID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `event_staff` (
  `eventID` int(11) NOT NULL,
  `staffID` int(11) NOT NULL,
  PRIMARY KEY (`eventID`,`staffID`),
  KEY `FK_ES_STAFF` (`staffID`),
  CONSTRAINT `FK_ES_EVENT` FOREIGN KEY (`eventID`) REFERENCES `event` (`eventID`),
  CONSTRAINT `FK_ES_STAFF` FOREIGN KEY (`staffID`) REFERENCES `staff` (`staffID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ─────────────────────────────────────────────────────────────────────────────
-- 7) Seed tối thiểu (để các FK hợp lệ)
-- ─────────────────────────────────────────────────────────────────────────────
-- insert dữ liệu 
-- File dữ liệu mẫu với password bcrypt hash

-- account
INSERT INTO account (userName, passWord, email, status, accountID, role) VALUES
('Le Van An', '$2b$10$En0826pBNJ9g3FHLHUr.tOzJhhEoMmv9MqpkYqjaGUASGaQAtS0Km', 'anlv@example.com', 'active', 'dn0006', 'donor'),
('Tran Thi Binh', '$2b$10$9BafzZwsLyP9yBH5DPZH5eI4hWTtaBCy.cyJQ1ZMv0HbV0JAUI6wC', 'binhtt@example.com', 'active', 'dn0007', 'donor'),
('Benh Vien Cho Ray', '$2b$10$8wnVHEqqWLsLoQ9v13TWeemvRNxwUYxGeeno4lPDOV5yXVuJnJb/S', 'crray@hospital.vn', 'active', 'hs0001', 'hospital'),
('Hoi Chu Thap Do VN', '$2b$10$tnn5m9I0E5WXZAPMD.GNseRt.Z6IFR8tyYeDByhn5n/MY87eV.MxC', 'redcross@org.vn', 'active', 'or0001', 'organization'),
('Ngan Hang Mau Trung Uong', '$2b$10$rum/N3SQ037FrSs.iPMASOp.wX.dv7oIkx7XBg6RxmMJTmuGs3Wh2', 'bloodbank@bbvn.vn', 'active', 'bb0001', 'bloodbank');


-- donor
INSERT INTO donor (donorID, name, cccd, dateOfBirth, address, bloodType, height, weight, lastDonationDate, rhFactor, eligibility, accountID) VALUES
(6, 'Le Van An', '079123456789', '1998-05-12', 'Hà Nội', 'A', '170', 65, '2025-06-15', '+', 'eligible', 'dn0006'),
(7, 'Tran Thi Binh', '079987654321', '2000-09-20', 'TP. Hồ Chí Minh', 'B', '160', 52, '2025-05-22', '+', 'eligible', 'dn0007');

-- hospital
INSERT INTO hospital (hospitalID, name, address, contactPerson, phone, accountID) VALUES
(1, 'Bệnh viện Chợ Rẫy', '201B Nguyễn Chí Thanh, Q.5, TP.HCM', 'Nguyen Van Khoa', '02838554137', 'hs0001');

-- organization
INSERT INTO organization (orgID, name, address, contactPerson, phone, accountID) VALUES
(1, 'Hội Chữ Thập Đỏ Việt Nam', '82 Nguyễn Du, Hà Nội', 'Pham Thi Lan', '02439436235', 'or0001');

-- blood_bank
INSERT INTO blood_bank (bankID, name, address, phone, contactPerson, accountID) VALUES
(1, 'Ngân hàng máu Trung ương', '78 Giải Phóng, Đống Đa, Hà Nội', '02438688123', 'Tran Van Hung', 'bb0001');

-- event
INSERT INTO event (eventID, location, startDate, endDate, date, requiredStaff, expectedVolume, status, orgID, expectedDonors) VALUES
(1, 'Nhà Văn Hóa Thanh Niên, TP.HCM', '2025-08-15', '2025-08-15', '2025-08-15', 10, 5000, 'completed', 1, 200),
(2, 'Trường Đại học Y Hà Nội', '2025-09-05', '2025-09-05', '2025-09-05', 12, 6000, 'completed', 1, 250);

-- blood_unit
INSERT INTO blood_unit (unitID, volume, status, expiryDate, eventID, donorID, collectionID, blood_type) VALUES
(1, 350, 'available', '2025-12-15', 1, 6, NULL, 'A+'),
(2, 350, 'available', '2025-12-15', 1, 7, NULL, 'B+'),
(3, 350, 'available', '2025-12-20', 2, 6, NULL, 'A+'),
(4, 350, 'available', '2025-12-20', 2, 7, NULL, 'B+');

-- request
INSERT INTO request (requestID, componentType, bloodType, rhFactor, volume, status, requestDate, priorityLevel, hospitalID) VALUES
(1, 'Whole Blood', 'A', '+', 350, 'pending', '2025-09-10', 'high', 1),
(2, 'Whole Blood', 'B', '+', 350, 'pending', '2025-09-11', 'medium', 1);

-- request_fulfillment
INSERT INTO request_fulfillment (fulfillmentID, requestID, componentID, volumeProvided) VALUES
(1, 1, 1, 350),
(2, 2, 2, 350);

COMMIT;
SET FOREIGN_KEY_CHECKS = 1;
