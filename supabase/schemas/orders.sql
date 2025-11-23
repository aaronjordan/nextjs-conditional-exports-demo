create type size as enum ('small', 'medium', 'large');

create table orders (
  "id" serial primary key,
  "name" text not null,
  "drink" text not null,
  "hot" boolean default true,
  "size" size
);
