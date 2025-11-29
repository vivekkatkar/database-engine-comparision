
create database test; 

create table students_1(
    id int primary key, 
    name text
) engine=myisam;

create table students_2(
    id int primary key, 
    name text
) engine=innodb;
