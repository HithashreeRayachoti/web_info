-- ISTE 240 PHP Practice Practical - provided database
-- Import this in Adminer: Import > File upload > Execute

DROP TABLE IF EXISTS clubs;

CREATE TABLE clubs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  room VARCHAR(20) NOT NULL,
  meets VARCHAR(20) NOT NULL,
  description TEXT
);

INSERT INTO clubs (name, room, meets, description) VALUES
  ('Data Science Club', 'GOL-1400', 'Monday', 'Kaggle nights, Python workshops and talks from industry.'),
  ('Women in Computing', 'GOL-2620', 'Tuesday', 'Community, mentorship and the annual WiC hackathon.'),
  ('Game Design Club', 'MAGIC-1050', 'Wednesday', 'Build a small game every month in Unity or Godot.'),
  ('Cricket Club', 'Field House', 'Saturday', 'Weekend practice and matches against nearby colleges.'),
  ('Web Dev Club', 'GOL-1520', 'Thursday', 'HTML, CSS, JS and PHP projects for campus groups.');
