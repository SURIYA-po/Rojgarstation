package com.nepaljob.backend.role.entity;


import lombok.Getter;
import lombok.Setter;

import javax.persistence.*;

@Entity
@Getter
@Setter
public class PersonRole  {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;

	private String name;

	private boolean isActive = false;

	public boolean getIsActive() {
		return isActive;
	}



}
