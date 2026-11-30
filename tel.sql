CREATE TABLE "member" (
  "mid" serial,
  "username" varchar(255) NOT NULL,
  "password" varchar(255) NOT NULL,
  PRIMARY KEY ("mid")
);

CREATE TABLE "tel_list" (
  "id" serial,
  "name" varchar(255),
  "phone" varchar(255),
  "email" varchar(255),
  "address" varchar(255),
  "etc" varchar(255),
  "created_at" datetime,
  "updated_at" datetime,
  PRIMARY KEY ("id")
);

COMMENT ON TABLE "member" IS '회원';

COMMENT ON TABLE "tel_list" IS '전화번호부';
