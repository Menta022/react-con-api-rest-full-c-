create database api_react

use api_react

create table personas(
	id int identity primary key,
	nombre varchar(50),
	apellido varchar(50),
	dni char(8),
	edad int
)

alter table personas add constraint tipo_unico unique (dni)

create procedure spSelectAll
as
begin
	select * from personas
end

exec spSelectAll

insert into personas (nombre,apellido,dni,edad)
values ('pepe','pig','30000000',36),
('pepa','pig','10000000',15)