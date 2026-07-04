package com.patilgreen.society.dto;

import jakarta.validation.constraints.*;

public class FamilyMemberDto {

    private Long id;

    @NotBlank(message = "Member name is required")
    private String memberName;

    @Min(value = 0, message = "Age must be positive")
    private Integer age;

    private String relation;

    @Pattern(regexp = "^[0-9]{10}$", message = "Mobile must be 10 digits")
    private String mobile;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getMemberName() { return memberName; }
    public void setMemberName(String memberName) { this.memberName = memberName; }
    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }
    public String getRelation() { return relation; }
    public void setRelation(String relation) { this.relation = relation; }
    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }
}
