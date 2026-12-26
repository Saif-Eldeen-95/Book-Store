USE bookstore;

INSERT INTO publisher (pub_id, name, address, phone_number) VALUES
(1,'Nile House','12 Fouad St, Alexandria','034800001'),
(2,'Delta Press','5 Tahrir Sq, Cairo','0225700002'),
(3,'Lighthouse Books','88 Corniche Rd, Alexandria','034900003');

INSERT INTO book (isbn, title, pub_id, publication_year, selling_price, category, stock_quantity, threshold) VALUES
('9780000000011','A Short Tour of Physics',1,2019,220,'Science',30,10),
('9780000000028','Cells and Life',2,2021,180,'Science',12,10),
('9780000000035','The Night Sky',3,2017,150,'Science',25,10),
('9780000000042','Seeing Colour',3,2020,260,'Art',30,10),
('9780000000059','Arabic Calligraphy Basics',1,2015,140,'Art',11,10),
('9780000000066','Modern Sculpture',2,2018,210,'Art',20,10),
('9780000000073','Paths of Faith',2,2012,90,'Religion',40,10),
('9780000000080','Stories of the Prophets',1,2016,120,'Religion',35,10),
('9780000000097','World Religions',3,2022,190,'Religion',18,10),
('9780000000103','Alexandria Through Time',1,2018,200,'History',11,10),
('9780000000110','Empires of the River',2,2022,240,'History',28,10),
('9780000000127','The Old Harbour',3,2014,160,'History',22,10),
('9780000000134','Maps and Mountains',3,2023,175,'Geography',26,10),
('9780000000141','Deserts of the World',1,2016,130,'Geography',0,5),
('9780000000158','Rivers and Seas',2,2020,155,'Geography',24,10);

INSERT INTO authors (auth_id, auth_name) VALUES
(1,'Mona Adel'),(2,'Karim Nabil'),(3,'Hany Samir'),(4,'Laila Fathy'),
(5,'Omar Zaki'),(6,'Youssef Amin'),(7,'Salma Raouf'),(8,'Tarek Fouad');

INSERT INTO book_author (book_isbn, auth_id) VALUES
('9780000000011',1),('9780000000028',2),('9780000000028',1),('9780000000035',3),
('9780000000042',4),('9780000000059',5),('9780000000066',4),('9780000000073',6),
('9780000000080',6),('9780000000097',6),('9780000000103',7),('9780000000103',5),
('9780000000110',7),('9780000000127',7),('9780000000134',8),('9780000000141',8),
('9780000000141',3),('9780000000158',8);

-- admin / admin123, every customer / customer123
INSERT INTO users (user_id, username, password_hash, fname, lname, email, phone_number, shipping_address, role, credit_card_number, expiry_date) VALUES
(1,'admin','$2b$10$7MOxPQvqFF5I0q/hNlL6sexS20ou2K/QhLCo/0pHa1mXy8OYXxf2e','Site','Admin','admin@bookstore.test','01000000000',NULL,'Admin',NULL,NULL),
(2,'nour','HASH','Nour','Hassan','nour@bookstore.test','01011111111','3 Port Said St, Alexandria','Customer','4111111111111111','2030-12-31'),
(3,'ahmed','HASH','Ahmed','Ali','ahmed@bookstore.test','01022222222','9 Haram St, Giza','Customer','4111111111111111','2030-12-31'),
(4,'sara','HASH','Sara','Mahmoud','sara@bookstore.test','01033333333','20 Abu Qir St, Alexandria','Customer','4111111111111111','2030-12-31'),
(5,'omar','HASH','Omar','Khaled','omar@bookstore.test','01044444444','7 Nasr Rd, Cairo','Customer','4111111111111111','2030-12-31'),
(6,'mariam','HASH','Mariam','Adel','mariam@bookstore.test','01055555555','15 Victoria, Alexandria','Customer','4111111111111111','2030-12-31'),
(7,'youssef','HASH','Youssef','Samy','youssef@bookstore.test','01066666666','2 Gleem, Alexandria','Customer','4111111111111111','2030-12-31');

-- Customers all start with admin123's hash replaced below
UPDATE users SET password_hash = (SELECT h FROM (SELECT password_hash AS h FROM users WHERE user_id = 1) t)
WHERE password_hash = 'HASH';

-- Past sales. Triggers fill the price, reduce stock and create publisher orders.
INSERT INTO customer_order (corder_id, user_id, order_datetime) VALUES
(1,2,NOW() - INTERVAL 5 MONTH),
(2,2,NOW() - INTERVAL 70 DAY),
(3,3,NOW() - INTERVAL 45 DAY),
(4,4,NOW() - INTERVAL 30 DAY),
(5,5,NOW() - INTERVAL 20 DAY),
(6,6,NOW() - INTERVAL 10 DAY),
(7,7,NOW() - INTERVAL 3 DAY),
(8,3,NOW() - INTERVAL 1 DAY);

INSERT INTO cust_order_item (corder_id, book_isbn, quantity) VALUES
(1,'9780000000011',2),(1,'9780000000103',1),
(2,'9780000000028',3),(2,'9780000000042',2),(2,'9780000000073',1),
(3,'9780000000011',4),(3,'9780000000059',2),(3,'9780000000110',2),
(4,'9780000000035',2),(4,'9780000000080',3),(4,'9780000000134',1),
(5,'9780000000042',3),(5,'9780000000127',2),(5,'9780000000158',4),
(6,'9780000000097',2),(6,'9780000000066',1),(6,'9780000000103',1),
(7,'9780000000011',1),(7,'9780000000134',3),
(8,'9780000000073',2),(8,'9780000000110',1),(8,'9780000000158',1);

-- Confirm the first replenishment order, the others stay pending
UPDATE publisher_order SET status = 'Confirmed', user_id = 1 WHERE porder_id = 1;