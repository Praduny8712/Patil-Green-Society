package com.patilgreen.society.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "family_members")
public class FamilyMember {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "flat_owner_id", nullable = false)
    private FlatOwner flatOwner;

    @Column(name = "member_name", nullable = false)
    private String memberName;

    private Integer age;

    private String relation;

    private String mobile;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public FlatOwner getFlatOwner() { return flatOwner; }
    public void setFlatOwner(FlatOwner flatOwner) { this.flatOwner = flatOwner; }
    public String getMemberName() { return memberName; }
    public void setMemberName(String memberName) { this.memberName = memberName; }
    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }
    public String getRelation() { return relation; }
    public void setRelation(String relation) { this.relation = relation; }
    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }
}
