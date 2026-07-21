import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "../../styles/profile.css";
import {
    getMyProfile,
    updateMyProfile,
} from "../../../services/studentService";

function Profile() {

    const [profile, setProfile] = useState(null);

    const [formData, setFormData] = useState({});

    const [editMode, setEditMode] = useState(false);
    const [isFirstLogin, setIsFirstLogin] = useState(false);

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

    try {

        const data = await getMyProfile();

        console.log(data);

        setProfile(data);

        setFormData({

            ...data,

            profile_photo: null,

            resume: null,

        });

        // Check if profile is completed
        const completed =

            data.phone &&
            data.gender &&
            data.dob &&
            data.department &&
            data.course &&
            data.academic_year &&
            data.cgpa &&
            data.skills &&
            data.resume;

        if (!completed) {

            setEditMode(true);

            setIsFirstLogin(true);

        } else {

            setEditMode(false);

            setIsFirstLogin(false);

        }

    }

    catch (err) {

        console.log(err);

    }

};
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({

            ...formData,

            [name]: value,

        });

    };

    const handleSave = async () => {

        try {

            const payload = new FormData();

            payload.append("phone", formData.phone || "");
            payload.append("gender", formData.gender || "");
            payload.append("dob", formData.dob || "");
            payload.append("department", formData.department || "");
            payload.append("course", formData.course || "");
            payload.append("academic_year", formData.academic_year || "");
            payload.append("cgpa", formData.cgpa || "");
            payload.append("skills", formData.skills || "");
            payload.append("linkedin", formData.linkedin || "");
            payload.append("github", formData.github || "");
            payload.append("portfolio", formData.portfolio || "");

            if (formData.profile_photo instanceof File) {

                payload.append(
                    "profile_photo",
                    formData.profile_photo
                );

            }

            if (formData.resume instanceof File) {

                payload.append(
                    "resume",
                    formData.resume
                );

            }

            const data = await updateMyProfile(payload);

            setProfile(data);

            setFormData({

                ...data,

                profile_photo: null,

                resume: null,

            });

            setEditMode(false);
            setIsFirstLogin(false);

            toast.success("Profile Updated Successfully");

        }

        catch (err) {

            console.log(err.response?.data);

            toast.error("Update Failed");

        }

    };

    if (!profile) {

        return (

            <div className="container-fluid">

                <div className="text-center mt-5">

                    <h4>Loading...</h4>

                </div>

            </div>

        );

    }

    return (

<div className="container-fluid py-4">

    {/* ==========================
            HEADER
    ========================== */}

    <div className="profile-banner mb-4">

        <div>

            <h2 className="fw-bold">

                {

                    profile.profile_completed ?

                    "My Profile"

                    :

                    "Complete Your Profile"

                }

            </h2>

            <p className="mb-0">

                {

                    profile.profile_completed ?

                    "Keep your profile updated."

                    :

                    "Complete your profile before applying for jobs."

                }

            </p>

        </div>

        {

            profile.profile_completed ?

            (

                !editMode ?

                <button

                    className="btn btn-primary px-4"

                    onClick={()=>setEditMode(true)}

                >

                    Edit Profile

                </button>

                :

                <div>

                    <button

                        className="btn btn-outline-secondary me-2"

                        onClick={()=>{

                            setEditMode(false);

                            setFormData({

                                ...profile,

                                profile_photo:null,

                                resume:null

                            });

                        }}

                    >

                        Cancel

                    </button>

                    <button

                        className="btn btn-primary"

                        onClick={handleSave}

                    >

                        Save Changes

                    </button>

                </div>

            )

            :

            <button

                className="btn btn-success px-4"

                onClick={handleSave}

            >

                Complete Profile

            </button>

        }

    </div>

    {/* ==========================
        PROFILE COMPLETION
    ========================== */}

    <div className="card border-0 shadow-sm rounded-4 mb-4">

        <div className="card-body">

            <div className="d-flex justify-content-between">

                <h5 className="fw-bold">

                    Profile Completion

                </h5>

                <span className="fw-bold text-primary">

                    {

                        profile.profile_completed ?

                        "100%"

                        :

                        "20%"

                    }

                </span>

            </div>

            <div className="progress mt-3">

                <div

                    className="progress-bar"

                    style={{

                        width:

                        profile.profile_completed ?

                        "100%"

                        :

                        "20%"

                    }}

                >

                </div>

            </div>

            {

                !profile.profile_completed &&

                <div className="alert alert-warning mt-4">

                    <strong>

                        Complete your profile

                    </strong>

                    <br/>

                    You must complete your profile before applying for jobs.

                </div>

            }

        </div>

    </div>

    <div className="row">
            
{/* ==========================
        LEFT PROFILE CARD
========================== */}

<div className="col-lg-4 mb-4">

    <div className="card border-0 shadow-sm rounded-4 overflow-hidden">

        {/* Cover */}

        <div
            style={{
                height: "120px",
                background:
                    "linear-gradient(135deg,#2563EB,#3B82F6)"
            }}
        ></div>

        <div className="card-body text-center">

            <div
                style={{
                    marginTop: "-70px",
                    marginBottom: "15px"
                }}
            >

                <img
                    src={
                        formData.profile_photo instanceof File
                            ? URL.createObjectURL(formData.profile_photo)
                            : profile.profile_photo
                            ? `http://127.0.0.1:8000${profile.profile_photo}`
                            : `https://ui-avatars.com/api/?name=${profile.username}&background=2563EB&color=fff&size=200`
                    }
                    alt="Profile"
                    className="rounded-circle border border-4 border-white shadow"
                    style={{
                        width: "140px",
                        height: "140px",
                        objectFit: "cover"
                    }}
                />

            </div>

            <h3 className="fw-bold mb-1">

                {profile.username}

            </h3>

            <p className="text-muted">

                Student

            </p>

            {

                profile.profile_completed ?

                <span className="badge bg-success">

                    Profile Completed

                </span>

                :

                <span className="badge bg-warning text-dark">

                    Profile Incomplete

                </span>

            }

            {

                editMode &&

                <div className="mt-4">

                    <label className="form-label fw-semibold">

                        Change Profile Photo

                    </label>

                    <input

                        type="file"

                        className="form-control"

                        accept="image/*"

                        onChange={(e)=>{

                            setFormData({

                                ...formData,

                                profile_photo:e.target.files[0]

                            })

                        }}

                    />

                </div>

            }

            <hr className="my-4"/>

            {/* Resume */}

            <div className="text-start">

                <h6 className="fw-bold mb-3">

                    Resume

                </h6>

                {

                    profile.resume ?

                    <a

                        href={profile.resume}

                        target="_blank"

                        rel="noreferrer"

                        className="btn btn-primary w-100"

                    >

                        Download Resume

                    </a>

                    :

                    <div className="alert alert-light border">

                        Resume not uploaded

                    </div>

                }

            </div>

            {

                editMode &&

                <div className="mt-3">

                    <input

                        type="file"

                        className="form-control"

                        accept=".pdf,.doc,.docx"

                        onChange={(e)=>{

                            setFormData({

                                ...formData,

                                resume:e.target.files[0]

                            })

                        }}

                    />

                </div>

            }

            <hr className="my-4"/>

            {/* Quick Info */}

            <div className="text-start">

                <div className="d-flex justify-content-between mb-2">

                    <strong>Email</strong>

                    <small>{profile.email}</small>

                </div>

                <div className="d-flex justify-content-between mb-2">

                    <strong>Department</strong>

                    <small>

                        {profile.department || "-"}

                    </small>

                </div>

                <div className="d-flex justify-content-between">

                    <strong>CGPA</strong>

                    <small>

                        {profile.cgpa || "-"}

                    </small>

                </div>

            </div>

        </div>

    </div>

</div>

                {/* RIGHT CONTENT */}

               {/* ==========================
        PERSONAL INFORMATION
========================== */}

<div className="col-lg-8">

    <div className="card border-0 shadow-sm rounded-4 mb-4">

        <div className="card-header bg-white border-0 pt-4 px-4">

            <h4 className="fw-bold mb-0">

                Personal Information

            </h4>

            <small className="text-muted">

                Basic personal details

            </small>

        </div>

        <div className="card-body px-4 pb-4">

            <div className="row">

                {/* Phone */}

                <div className="col-md-6 mb-4">

                    <label className="form-label fw-semibold">

                        Phone Number

                    </label>

                    {

                        editMode ?

                        <input

                            type="text"

                            className="form-control"

                            value={formData.phone || ""}

                            onChange={handleChange}

                            name="phone"

                            placeholder="Enter phone number"

                        />

                        :

                        <div className="profile-view">

                            {profile.phone || "-"}

                        </div>

                    }

                </div>

                {/* Gender */}

                <div className="col-md-6 mb-4">

                    <label className="form-label fw-semibold">

                        Gender

                    </label>

                    {

                        editMode ?

                        <select

                            className="form-select"

                            name="gender"

                            value={formData.gender || ""}

                            onChange={handleChange}

                        >

                            <option value="">

                                Select Gender

                            </option>

                            <option value="male">

                                Male

                            </option>

                            <option value="female">

                                Female

                            </option>

                            <option value="other">

                                Other

                            </option>

                        </select>

                        :

                        <div className="profile-view">

                            {profile.gender || "-"}

                        </div>

                    }

                </div>

                {/* DOB */}

                <div className="col-md-6 mb-4">

                    <label className="form-label fw-semibold">

                        Date of Birth

                    </label>

                    {

                        editMode ?

                        <input

                            type="date"

                            className="form-control"

                            name="dob"

                            value={formData.dob || ""}

                            onChange={handleChange}

                        />

                        :

                        <div className="profile-view">

                            {profile.dob || "-"}

                        </div>

                    }

                </div>

                {/* Email */}

                <div className="col-md-6 mb-4">

                    <label className="form-label fw-semibold">

                        Email Address

                    </label>

                    <div className="profile-view bg-light">

                        {profile.email}

                    </div>

                </div>

            </div>

        </div>

    </div>

{/* ACADEMIC INFORMATION */}

{/* ==========================
        ACADEMIC INFORMATION
========================== */}

<div className="card border-0 shadow-sm rounded-4 mb-4">

    <div className="card-header bg-white border-0 pt-4 px-4">

        <h4 className="fw-bold mb-0">

            Academic Information

        </h4>

        <small className="text-muted">

            Your educational details

        </small>

    </div>

    <div className="card-body px-4 pb-4">

        <div className="row">

            {/* Department */}

            <div className="col-md-6 mb-4">

                <label className="form-label fw-semibold">

                    Department

                </label>

                {

                    editMode ?

                    <input

                        type="text"

                        className="form-control"

                        name="department"

                        value={formData.department || ""}

                        onChange={handleChange}

                        placeholder="Enter Department"

                    />

                    :

                    <div className="profile-view">

                        {profile.department || "-"}

                    </div>

                }

            </div>

            {/* Course */}

            <div className="col-md-6 mb-4">

                <label className="form-label fw-semibold">

                    Course

                </label>

                {

                    editMode ?

                    <input

                        type="text"

                        className="form-control"

                        name="course"

                        value={formData.course || ""}

                        onChange={handleChange}

                        placeholder="Enter Course"

                    />

                    :

                    <div className="profile-view">

                        {profile.course || "-"}

                    </div>

                }

            </div>

            {/* Academic Year */}

            <div className="col-md-6 mb-4">

                <label className="form-label fw-semibold">

                    Academic Year

                </label>

                {

                    editMode ?

                    <input

                        type="number"

                        className="form-control"

                        name="academic_year"

                        value={formData.academic_year || ""}

                        onChange={handleChange}

                        placeholder="2026"

                    />

                    :

                    <div className="profile-view">

                        {profile.academic_year || "-"}

                    </div>

                }

            </div>

            {/* CGPA */}

            <div className="col-md-6 mb-4">

                <label className="form-label fw-semibold">

                    CGPA

                </label>

                {

                    editMode ?

                    <input

                        type="number"

                        step="0.01"

                        className="form-control"

                        name="cgpa"

                        value={formData.cgpa || ""}

                        onChange={handleChange}

                        placeholder="Enter CGPA"

                    />

                    :

                    <div className="profile-view">

                        {profile.cgpa || "-"}

                    </div>

                }

            </div>

        </div>

    </div>

</div>

{/* RESUME */}

{/* ==========================
        PROFESSIONAL INFORMATION
========================== */}

<div className="card border-0 shadow-sm rounded-4 mb-4">

    <div className="card-header bg-white border-0 pt-4 px-4">

        <h4 className="fw-bold mb-0">

            Professional Information

        </h4>

        <small className="text-muted">

            Showcase your skills and online presence

        </small>

    </div>

    <div className="card-body px-4 pb-4">

        {/* Skills */}

        <div className="mb-4">

            <label className="form-label fw-semibold">

                Skills

            </label>

            {

                editMode ?

                <textarea

                    className="form-control"

                    rows="3"

                    name="skills"

                    placeholder="Python, Django, React, HTML, CSS"

                    value={formData.skills || ""}

                    onChange={handleChange}

                />

                :

                <div className="skills-container">

                    {

                        profile.skills ?

                        profile.skills.split(",").map((skill,index)=>(

                            <span

                                key={index}

                                className="skill-badge"

                            >

                                {skill.trim()}

                            </span>

                        ))

                        :

                        <span className="text-muted">

                            No skills added

                        </span>

                    }

                </div>

            }

        </div>

        <div className="row">

            {/* LinkedIn */}

            <div className="col-md-4 mb-4">

                <label className="form-label fw-semibold">

                    LinkedIn

                </label>

                {

                    editMode ?

                    <input

                        type="url"

                        className="form-control"

                        name="linkedin"

                        value={formData.linkedin || ""}

                        onChange={handleChange}

                        placeholder="https://linkedin.com/in/username"

                    />

                    :

                    <div className="profile-view">

                        {

                            profile.linkedin ?

                            <a

                                href={profile.linkedin}

                                target="_blank"

                                rel="noreferrer"

                            >

                                View Profile

                            </a>

                            :

                            "-"

                        }

                    </div>

                }

            </div>

            {/* GitHub */}

            <div className="col-md-4 mb-4">

                <label className="form-label fw-semibold">

                    GitHub

                </label>

                {

                    editMode ?

                    <input

                        type="url"

                        className="form-control"

                        name="github"

                        value={formData.github || ""}

                        onChange={handleChange}

                        placeholder="https://github.com/username"

                    />

                    :

                    <div className="profile-view">

                        {

                            profile.github ?

                            <a

                                href={profile.github}

                                target="_blank"

                                rel="noreferrer"

                            >

                                View GitHub

                            </a>

                            :

                            "-"

                        }

                    </div>

                }

            </div>

            {/* Portfolio */}

            <div className="col-md-4 mb-4">

                <label className="form-label fw-semibold">

                    Portfolio

                </label>

                {

                    editMode ?

                    <input

                        type="url"

                        className="form-control"

                        name="portfolio"

                        value={formData.portfolio || ""}

                        onChange={handleChange}

                        placeholder="https://yourportfolio.com"

                    />

                    :

                    <div className="profile-view">

                        {

                            profile.portfolio ?

                            <a

                                href={profile.portfolio}

                                target="_blank"

                                rel="noreferrer"

                            >

                                Visit Portfolio

                            </a>

                            :

                            "-"

                        }

                    </div>

                }

            </div>

        </div>

    </div>
    </div>
    </div>
    </div>

</div>    

);


}

export default Profile;