import { useState, type FormEvent } from "react";

type RegistrationRole = "STUDENT" | "TEACHER";
type RegisterMode = "SELECT" | RegistrationRole;

interface RegisterPageProps {
  mode: RegisterMode;
  onSelectRole: (role: RegistrationRole) => void;
  onRegisterSuccess: (user: {
    name: string;
    email: string;
    password: string;
    role: RegistrationRole;
  }) => void;
  onBackToSelect: () => void;
  onBackHome: () => void;
  onNavigateSignIn: () => void;
}

interface PopupState {
  type: "error" | "success";
  title: string;
  message: string;
}

function Stepper({
  steps,
  currentStep,
}: {
  steps: string[];
  currentStep: number;
}) {
  return (
    <div className="stepper" aria-label="Registration progress">
      {steps.map((label, index) => {
        const stepNum = index + 1;
        const status =
          stepNum < currentStep
            ? "completed"
            : stepNum === currentStep
              ? "active"
              : "";
        return (
          <div key={label} className={`stepper-item ${status}`}>
            <div className="stepper-circle">
              {stepNum < currentStep ? "✓" : stepNum}
            </div>
            <span className="stepper-label">{label}</span>
          </div>
        );
      })}
    </div>
  );
}

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function RegisterPage({
  mode,
  onSelectRole,
  onRegisterSuccess,
  onBackToSelect,
  onBackHome,
  onNavigateSignIn,
}: RegisterPageProps) {
  const [popup, setPopup] = useState<PopupState | null>(null);
  const [studentStep, setStudentStep] = useState(1);
  const [teacherStep, setTeacherStep] = useState(1);
  const [showStudentPassword, setShowStudentPassword] = useState(false);
  const [showStudentConfirmPassword, setShowStudentConfirmPassword] =
    useState(false);
  const [showTeacherPassword, setShowTeacherPassword] = useState(false);
  const [showTeacherConfirmPassword, setShowTeacherConfirmPassword] =
    useState(false);

  const [studentForm, setStudentForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    dob: "",
    gender: "",
    studentClass: "",
    schoolName: "",
    educationBoard: "",
    city: "",
    state: "",
    profilePictureName: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
    confirmStudent: false,
  });

  const [teacherForm, setTeacherForm] = useState({
    fullName: "",
    officialEmail: "",
    mobile: "",
    dob: "",
    gender: "",
    schoolName: "",
    schoolAddress: "",
    educationBoard: "",
    city: "",
    state: "",
    designation: "",
    qualification: "",
    subjectSpecialisation: "",
    teachingExperience: "",
    shortBio: "",
    documentName: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  function isValidMobile(mobile: string): boolean {
    return /^\d{10}$/.test(mobile.trim());
  }

  function isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function isValidName(name: string): boolean {
    return /^[A-Za-z\s.]{2,60}$/.test(name.trim());
  }

  function isPastDate(dateStr: string): boolean {
    if (!dateStr) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(dateStr) < today;
  }

  function handleStudentNext() {
    if (studentStep === 1) {
      if (!isValidName(studentForm.fullName)) {
        setPopup({
          type: "error",
          title: "Invalid Full Name",
          message:
            "Full Name must be at least 2 letters and contain only alphabets and spaces.",
        });
        return;
      }
      if (!isValidEmail(studentForm.email)) {
        setPopup({
          type: "error",
          title: "Invalid Email Address",
          message: "Please enter a valid email address.",
        });
        return;
      }
      if (!isValidMobile(studentForm.mobile)) {
        setPopup({
          type: "error",
          title: "Invalid Mobile Number",
          message: "Mobile Number must be exactly 10 digits.",
        });
        return;
      }
      if (!isPastDate(studentForm.dob)) {
        setPopup({
          type: "error",
          title: "Invalid Date of Birth",
          message: "Please select a valid Date of Birth in the past.",
        });
        return;
      }
      setStudentStep(2);
    } else if (studentStep === 2) {
      if (
        !studentForm.studentClass ||
        studentForm.schoolName.trim().length < 3 ||
        !studentForm.educationBoard ||
        studentForm.city.trim().length < 2 ||
        studentForm.state.trim().length < 2
      ) {
        setPopup({
          type: "error",
          title: "Incomplete Academic Details",
          message:
            "Please fill in Class, School Name (min 3 chars), Education Board, City, and State.",
        });
        return;
      }
      setStudentStep(3);
    }
  }

  function handleStudentSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (studentForm.password.length < 8) {
      setPopup({
        type: "error",
        title: "Weak Password",
        message: "Password must be at least 8 characters long.",
      });
      return;
    }
    if (studentForm.password !== studentForm.confirmPassword) {
      setPopup({
        type: "error",
        title: "Password Mismatch",
        message: "Password and Confirm Password do not match.",
      });
      return;
    }
    if (!studentForm.agreeTerms || !studentForm.confirmStudent) {
      setPopup({
        type: "error",
        title: "Confirmation Required",
        message:
          "Please accept the Terms & Conditions and confirm your student status.",
      });
      return;
    }

    setPopup({
      type: "success",
      title: "Student Account Created",
      message: `STUDENT registration submitted for ${studentForm.fullName.trim()} (${studentForm.email.trim()}).`,
    });
  }

  function handleTeacherNext() {
    if (teacherStep === 1) {
      if (
        !teacherForm.fullName.trim() ||
        !isValidEmail(teacherForm.officialEmail) ||
        !isValidMobile(teacherForm.mobile) ||
        !teacherForm.dob
      ) {
        setPopup({
          type: "error",
          title: "Incomplete Personal Details",
          message:
            "Please enter a valid Full Name, Official Email, 10-digit Mobile Number, and Date of Birth.",
        });
        return;
      }
      setTeacherStep(2);
    } else if (teacherStep === 2) {
      if (
        !teacherForm.schoolName.trim() ||
        !teacherForm.designation ||
        !teacherForm.schoolAddress.trim() ||
        !teacherForm.educationBoard ||
        !teacherForm.city.trim() ||
        !teacherForm.state.trim() ||
        !teacherForm.qualification ||
        !teacherForm.subjectSpecialisation.trim() ||
        !teacherForm.teachingExperience
      ) {
        setPopup({
          type: "error",
          title: "Incomplete Professional Details",
          message:
            "Please complete all required School & Role and Professional Details fields.",
        });
        return;
      }
      setTeacherStep(3);
    }
  }

  function handleTeacherSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!teacherForm.documentName) {
      setPopup({
        type: "error",
        title: "Document Required",
        message:
          "Please upload your Teacher ID, School ID, or Appointment Letter.",
      });
      return;
    }
    if (teacherForm.password.length < 8) {
      setPopup({
        type: "error",
        title: "Weak Password",
        message: "Password must be at least 8 characters long.",
      });
      return;
    }
    if (teacherForm.password !== teacherForm.confirmPassword) {
      setPopup({
        type: "error",
        title: "Password Mismatch",
        message: "Password and Confirm Password do not match.",
      });
      return;
    }
    if (!teacherForm.agreeTerms) {
      setPopup({
        type: "error",
        title: "Terms Required",
        message:
          "Please accept the Terms & Conditions and teacher verification.",
      });
      return;
    }

    setPopup({
      type: "success",
      title: "Teacher Account Created",
      message: `TEACHER registration submitted for ${teacherForm.fullName.trim()} (${teacherForm.officialEmail.trim()}).`,
    });
  }

  return (
    <div className="register-container">
      {popup && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reg-modal-title"
          onClick={() => setPopup(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className={`modal-icon ${popup.type}`} aria-hidden="true">
              {popup.type === "success" ? "✓" : "!"}
            </div>
            <h3 id="reg-modal-title">{popup.title}</h3>
            <p>{popup.message}</p>
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                justifyContent: "center",
              }}
            >
              {popup.type === "success" ? (
                <>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      const isTeacher = mode === "TEACHER";
                      setPopup(null);
                      onRegisterSuccess({
                        name: isTeacher
                          ? teacherForm.fullName.trim()
                          : studentForm.fullName.trim(),
                        email: isTeacher
                          ? teacherForm.officialEmail.trim()
                          : studentForm.email.trim(),
                        password: isTeacher
                          ? teacherForm.password
                          : studentForm.password,
                        role: isTeacher ? "TEACHER" : "STUDENT",
                      });
                    }}
                  >
                    Go to Login →
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setPopup(null);
                      setStudentStep(1);
                      setTeacherStep(1);
                      onBackToSelect();
                    }}
                  >
                    Close
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setPopup(null)}
                >
                  OK, Got it
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Role Selection View (/register) */}
      {mode === "SELECT" && (
        <>
          <div className="register-header">
            <h1>Join SkillSkuul</h1>
            <p>
              Choose your account type to get started with the right learning
              &amp; mentoring tools.
            </p>
          </div>

          <div
            className="role-grid"
            role="group"
            aria-label="Registration type selection"
          >
            <div
              className="role-card"
              onClick={() => {
                setStudentStep(1);
                onSelectRole("STUDENT");
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setStudentStep(1);
                  onSelectRole("STUDENT");
                }
              }}
            >
              <div>
                <div className="role-icon" aria-hidden="true">
                  🎓
                </div>
                <h2>Student Registration</h2>
                <p>
                  Join Skiilskuul to learn, participate in competitions, connect
                  with students and showcase your talent.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={(e) => {
                  e.stopPropagation();
                  setStudentStep(1);
                  onSelectRole("STUDENT");
                }}
              >
                Register as Student
              </button>
            </div>

            <div
              className="role-card"
              onClick={() => {
                setTeacherStep(1);
                onSelectRole("TEACHER");
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setTeacherStep(1);
                  onSelectRole("TEACHER");
                }
              }}
            >
              <div>
                <div className="role-icon" aria-hidden="true">
                  📖
                </div>
                <h2>Teacher Registration</h2>
                <p>
                  Join Skiilskuul to guide students, share learning resources,
                  manage activities and mentor student communities.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={(e) => {
                  e.stopPropagation();
                  setTeacherStep(1);
                  onSelectRole("TEACHER");
                }}
              >
                Register as Teacher
              </button>
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              color: "var(--muted)",
              fontSize: "0.95rem",
            }}
          >
            Already have an account?{" "}
            <button
              type="button"
              className="nav-btn"
              style={{ color: "var(--primary)", fontWeight: 600 }}
              onClick={onNavigateSignIn}
            >
              Login
            </button>
            {" · "}
            <button type="button" className="nav-btn" onClick={onBackHome}>
              ← Back to Home
            </button>
          </div>
        </>
      )}

      {/* Student Registration 3-Step Wizard (/register/student) */}
      {mode === "STUDENT" && (
        <div className="reg-form-card">
          <div className="reg-form-top">
            <div>
              <h1 style={{ margin: 0, fontSize: "1.6rem" }}>
                Student Registration
              </h1>
              <p
                style={{
                  margin: "0.25rem 0 0",
                  color: "var(--muted)",
                  fontSize: "0.92rem",
                }}
              >
                Create your SkillSkuul student account
              </p>
            </div>
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
            >
              <span className="role-badge">🎓 Role: STUDENT</span>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onBackToSelect}
              >
                ← Back
              </button>
            </div>
          </div>

          <Stepper
            steps={["Personal Details", "Academic Details", "Create Account"]}
            currentStep={studentStep}
          />

          <form onSubmit={handleStudentSubmit}>
            {studentStep === 1 && (
              <>
                <div className="form-section-title">
                  👤 Personal Information
                </div>
                <div className="form-grid-2">
                  <div className="field">
                    <label htmlFor="st-fullname">Full Name *</label>
                    <input
                      id="st-fullname"
                      type="text"
                      placeholder="Enter your full name"
                      value={studentForm.fullName}
                      onChange={(e) =>
                        setStudentForm({
                          ...studentForm,
                          fullName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="st-email">Email Address *</label>
                    <input
                      id="st-email"
                      type="email"
                      placeholder="Enter your email address"
                      value={studentForm.email}
                      onChange={(e) =>
                        setStudentForm({
                          ...studentForm,
                          email: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="st-mobile">Mobile Number *</label>
                    <input
                      id="st-mobile"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="Enter 10-digit mobile number"
                      value={studentForm.mobile}
                      onChange={(e) =>
                        setStudentForm({
                          ...studentForm,
                          mobile: e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10),
                        })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="st-dob">Date of Birth *</label>
                    <input
                      id="st-dob"
                      type="date"
                      value={studentForm.dob}
                      onChange={(e) =>
                        setStudentForm({ ...studentForm, dob: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="st-gender">Gender (Optional)</label>
                    <select
                      id="st-gender"
                      value={studentForm.gender}
                      onChange={(e) =>
                        setStudentForm({
                          ...studentForm,
                          gender: e.target.value,
                        })
                      }
                    >
                      <option value="">Select gender</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Non-binary">Non-binary</option>
                      <option value="Prefer not to say">
                        Prefer not to say
                      </option>
                    </select>
                  </div>
                </div>
                <div
                  className="step-actions"
                  style={{ justifyContent: "flex-end" }}
                >
                  <button
                    type="button"
                    className="btn-cocoa"
                    onClick={handleStudentNext}
                  >
                    Next: Academic Details →
                  </button>
                </div>
              </>
            )}

            {studentStep === 2 && (
              <>
                <div className="form-section-title">
                  🎓 Academic Information
                </div>
                <div className="form-grid-2">
                  <div className="field">
                    <label htmlFor="st-class">Class *</label>
                    <select
                      id="st-class"
                      value={studentForm.studentClass}
                      onChange={(e) =>
                        setStudentForm({
                          ...studentForm,
                          studentClass: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="">
                        Select class (9th / 10th / 11th / 12th)
                      </option>
                      <option value="9th">Class 9th</option>
                      <option value="10th">Class 10th</option>
                      <option value="11th">Class 11th</option>
                      <option value="12th">Class 12th</option>
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="st-school">School Name *</label>
                    <input
                      id="st-school"
                      type="text"
                      placeholder="Search or enter your school"
                      value={studentForm.schoolName}
                      onChange={(e) =>
                        setStudentForm({
                          ...studentForm,
                          schoolName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="st-board">Education Board *</label>
                    <select
                      id="st-board"
                      value={studentForm.educationBoard}
                      onChange={(e) =>
                        setStudentForm({
                          ...studentForm,
                          educationBoard: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="">Select education board</option>
                      <option value="CBSE">CBSE</option>
                      <option value="ICSE">ICSE</option>
                      <option value="State Board">State Board</option>
                      <option value="IB">IB</option>
                      <option value="IGCSE">IGCSE</option>
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="st-city">City *</label>
                    <input
                      id="st-city"
                      type="text"
                      placeholder="Enter city"
                      value={studentForm.city}
                      onChange={(e) =>
                        setStudentForm({ ...studentForm, city: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="st-state">State *</label>
                    <input
                      id="st-state"
                      type="text"
                      placeholder="Enter state"
                      value={studentForm.state}
                      onChange={(e) =>
                        setStudentForm({
                          ...studentForm,
                          state: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="st-pic">Profile Picture (Optional)</label>
                    <label className="upload-box" htmlFor="st-pic">
                      {studentForm.profilePictureName
                        ? `Selected: ${studentForm.profilePictureName}`
                        : "Click to upload JPG, PNG (Max 2 MB)"}
                      <input
                        id="st-pic"
                        type="file"
                        accept="image/png,image/jpeg"
                        style={{ display: "none" }}
                        onChange={(e) =>
                          setStudentForm({
                            ...studentForm,
                            profilePictureName: e.target.files?.[0]?.name ?? "",
                          })
                        }
                      />
                    </label>
                  </div>
                </div>
                <div className="step-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setStudentStep(1)}
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    className="btn-cocoa"
                    onClick={handleStudentNext}
                  >
                    Next: Create Account →
                  </button>
                </div>
              </>
            )}

            {studentStep === 3 && (
              <>
                <div className="form-section-title">🔐 Account Security</div>
                <div className="form-grid-2">
                  <div className="field">
                    <label htmlFor="st-password">Password *</label>
                    <div className="input-with-icon">
                      <input
                        id="st-password"
                        type={showStudentPassword ? "text" : "password"}
                        style={{ paddingLeft: "0.8rem" }}
                        placeholder="Minimum 8 characters"
                        value={studentForm.password}
                        onChange={(e) =>
                          setStudentForm({
                            ...studentForm,
                            password: e.target.value,
                          })
                        }
                        required
                      />
                      <button
                        type="button"
                        className="input-icon-right"
                        aria-label={
                          showStudentPassword
                            ? "Hide password"
                            : "Show password"
                        }
                        onClick={() => setShowStudentPassword((prev) => !prev)}
                      >
                        <EyeIcon open={showStudentPassword} />
                      </button>
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="st-confirm-password">
                      Confirm Password *
                    </label>
                    <div className="input-with-icon">
                      <input
                        id="st-confirm-password"
                        type={showStudentConfirmPassword ? "text" : "password"}
                        style={{ paddingLeft: "0.8rem" }}
                        placeholder="Re-enter password"
                        value={studentForm.confirmPassword}
                        onChange={(e) =>
                          setStudentForm({
                            ...studentForm,
                            confirmPassword: e.target.value,
                          })
                        }
                        required
                      />
                      <button
                        type="button"
                        className="input-icon-right"
                        aria-label={
                          showStudentConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                        onClick={() =>
                          setShowStudentConfirmPassword((prev) => !prev)
                        }
                      >
                        <EyeIcon open={showStudentConfirmPassword} />
                      </button>
                    </div>
                  </div>
                </div>

                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={studentForm.agreeTerms}
                    onChange={(e) =>
                      setStudentForm({
                        ...studentForm,
                        agreeTerms: e.target.checked,
                      })
                    }
                    required
                  />
                  <span>
                    I agree to the Terms &amp; Conditions and Privacy Policy. *
                  </span>
                </label>

                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={studentForm.confirmStudent}
                    onChange={(e) =>
                      setStudentForm({
                        ...studentForm,
                        confirmStudent: e.target.checked,
                      })
                    }
                    required
                  />
                  <span>
                    I confirm that I am a student of Class 9th – 12th and the
                    information provided is correct. *
                  </span>
                </label>

                <div className="step-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setStudentStep(2)}
                  >
                    ← Previous
                  </button>
                  <button type="submit" className="btn-cocoa">
                    Create Student Account fast
                  </button>
                </div>
              </>
            )}
          </form>

          <div
            style={{
              marginTop: "1.25rem",
              textAlign: "center",
              fontSize: "0.92rem",
            }}
          >
            Already have an account?{" "}
            <button
              type="button"
              className="nav-btn"
              style={{ color: "var(--primary)", fontWeight: 600 }}
              onClick={onNavigateSignIn}
            >
              Login
            </button>
          </div>
        </div>
      )}

      {/* Teacher Registration 3-Step Wizard (/register/teacher) */}
      {mode === "TEACHER" && (
        <div className="reg-form-card">
          <div className="reg-form-top">
            <div>
              <h1 style={{ margin: 0, fontSize: "1.6rem" }}>
                Teacher Registration
              </h1>
              <p
                style={{
                  margin: "0.25rem 0 0",
                  color: "var(--muted)",
                  fontSize: "0.92rem",
                }}
              >
                Create your SkillSkuul teacher account
              </p>
            </div>
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
            >
              <span className="role-badge">📖 Role: TEACHER</span>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onBackToSelect}
              >
                ← Back
              </button>
            </div>
          </div>

          <Stepper
            steps={[
              "Personal Details",
              "Professional Details",
              "Account & Verification",
            ]}
            currentStep={teacherStep}
          />

          <form onSubmit={handleTeacherSubmit}>
            {teacherStep === 1 && (
              <>
                <div className="form-section-title">
                  👤 Personal Information
                </div>
                <div className="form-grid-2">
                  <div className="field">
                    <label htmlFor="tr-fullname">Full Name *</label>
                    <input
                      id="tr-fullname"
                      type="text"
                      placeholder="Enter your full name"
                      value={teacherForm.fullName}
                      onChange={(e) =>
                        setTeacherForm({
                          ...teacherForm,
                          fullName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="tr-email">Official Email Address *</label>
                    <input
                      id="tr-email"
                      type="email"
                      placeholder="Enter your official email"
                      value={teacherForm.officialEmail}
                      onChange={(e) =>
                        setTeacherForm({
                          ...teacherForm,
                          officialEmail: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="tr-mobile">Mobile Number *</label>
                    <input
                      id="tr-mobile"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="Enter 10-digit mobile number"
                      value={teacherForm.mobile}
                      onChange={(e) =>
                        setTeacherForm({
                          ...teacherForm,
                          mobile: e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10),
                        })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="tr-dob">Date of Birth *</label>
                    <input
                      id="tr-dob"
                      type="date"
                      value={teacherForm.dob}
                      onChange={(e) =>
                        setTeacherForm({ ...teacherForm, dob: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="tr-gender">Gender (Optional)</label>
                    <select
                      id="tr-gender"
                      value={teacherForm.gender}
                      onChange={(e) =>
                        setTeacherForm({
                          ...teacherForm,
                          gender: e.target.value,
                        })
                      }
                    >
                      <option value="">Select gender</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Non-binary">Non-binary</option>
                      <option value="Prefer not to say">
                        Prefer not to say
                      </option>
                    </select>
                  </div>
                </div>
                <div
                  className="step-actions"
                  style={{ justifyContent: "flex-end" }}
                >
                  <button
                    type="button"
                    className="btn-cocoa"
                    onClick={handleTeacherNext}
                  >
                    Next: Professional Details →
                  </button>
                </div>
              </>
            )}

            {teacherStep === 2 && (
              <>
                <div className="form-section-title">
                  🏫 School &amp; Role Information
                </div>
                <div className="form-grid-2">
                  <div className="field">
                    <label htmlFor="tr-school">School Name *</label>
                    <input
                      id="tr-school"
                      type="text"
                      placeholder="Search or enter your school"
                      value={teacherForm.schoolName}
                      onChange={(e) =>
                        setTeacherForm({
                          ...teacherForm,
                          schoolName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="tr-designation">Designation *</label>
                    <select
                      id="tr-designation"
                      value={teacherForm.designation}
                      onChange={(e) =>
                        setTeacherForm({
                          ...teacherForm,
                          designation: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="">Select designation</option>
                      <option value="PRT">Primary Teacher (PRT)</option>
                      <option value="TGT">
                        Trained Graduate Teacher (TGT)
                      </option>
                      <option value="PGT">Post Graduate Teacher (PGT)</option>
                      <option value="HOD">Head of Department (HOD)</option>
                      <option value="Principal">
                        Principal / Vice Principal
                      </option>
                      <option value="Mentor">Activity / Club Mentor</option>
                    </select>
                  </div>

                  <div className="field full-span">
                    <label htmlFor="tr-school-address">School Address *</label>
                    <input
                      id="tr-school-address"
                      type="text"
                      placeholder="Enter school address"
                      value={teacherForm.schoolAddress}
                      onChange={(e) =>
                        setTeacherForm({
                          ...teacherForm,
                          schoolAddress: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="tr-board">Education Board *</label>
                    <select
                      id="tr-board"
                      value={teacherForm.educationBoard}
                      onChange={(e) =>
                        setTeacherForm({
                          ...teacherForm,
                          educationBoard: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="">Select education board</option>
                      <option value="CBSE">CBSE</option>
                      <option value="ICSE">ICSE</option>
                      <option value="State Board">State Board</option>
                      <option value="IB">IB</option>
                      <option value="IGCSE">IGCSE</option>
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="tr-city">City *</label>
                    <input
                      id="tr-city"
                      type="text"
                      placeholder="Enter city"
                      value={teacherForm.city}
                      onChange={(e) =>
                        setTeacherForm({ ...teacherForm, city: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="tr-state">State *</label>
                    <input
                      id="tr-state"
                      type="text"
                      placeholder="Enter state"
                      value={teacherForm.state}
                      onChange={(e) =>
                        setTeacherForm({
                          ...teacherForm,
                          state: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="form-section-title">
                  💼 Professional Details
                </div>
                <div className="form-grid-2">
                  <div className="field">
                    <label htmlFor="tr-qualification">
                      Highest Qualification *
                    </label>
                    <select
                      id="tr-qualification"
                      value={teacherForm.qualification}
                      onChange={(e) =>
                        setTeacherForm({
                          ...teacherForm,
                          qualification: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="">Select highest qualification</option>
                      <option value="B.Ed">B.Ed</option>
                      <option value="M.Ed">M.Ed</option>
                      <option value="B.Sc / B.A / B.Com">
                        B.Sc / B.A / B.Com
                      </option>
                      <option value="M.Sc / M.A / M.Com">
                        M.Sc / M.A / M.Com
                      </option>
                      <option value="Ph.D">Ph.D</option>
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="tr-subject">Subject Specialisation *</label>
                    <input
                      id="tr-subject"
                      type="text"
                      placeholder="e.g. Mathematics, Physics, English"
                      value={teacherForm.subjectSpecialisation}
                      onChange={(e) =>
                        setTeacherForm({
                          ...teacherForm,
                          subjectSpecialisation: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="tr-experience">Teaching Experience *</label>
                    <select
                      id="tr-experience"
                      value={teacherForm.teachingExperience}
                      onChange={(e) =>
                        setTeacherForm({
                          ...teacherForm,
                          teachingExperience: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="">Select experience (years)</option>
                      <option value="0-2 years">0–2 years</option>
                      <option value="3-5 years">3–5 years</option>
                      <option value="6-10 years">6–10 years</option>
                      <option value="10+ years">10+ years</option>
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="tr-bio">Short Bio (Optional)</label>
                    <textarea
                      id="tr-bio"
                      rows={2}
                      maxLength={250}
                      placeholder="Tell us about yourself (max 250 characters)"
                      value={teacherForm.shortBio}
                      onChange={(e) =>
                        setTeacherForm({
                          ...teacherForm,
                          shortBio: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="step-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setTeacherStep(1)}
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    className="btn-cocoa"
                    onClick={handleTeacherNext}
                  >
                    Next: Account &amp; Verification →
                  </button>
                </div>
              </>
            )}

            {teacherStep === 3 && (
              <>
                <div className="form-section-title">
                  📄 Document Verification &amp; Security
                </div>
                <div className="form-grid-2">
                  <div className="field full-span">
                    <label htmlFor="tr-doc">
                      Upload Teacher ID / School ID / Appointment Letter *
                    </label>
                    <label className="upload-box" htmlFor="tr-doc">
                      {teacherForm.documentName
                        ? `Selected: ${teacherForm.documentName}`
                        : "Click to upload PDF, JPG, PNG (Max 5 MB)"}
                      <input
                        id="tr-doc"
                        type="file"
                        accept=".pdf,image/png,image/jpeg"
                        style={{ display: "none" }}
                        onChange={(e) =>
                          setTeacherForm({
                            ...teacherForm,
                            documentName: e.target.files?.[0]?.name ?? "",
                          })
                        }
                      />
                    </label>
                  </div>

                  <div className="field">
                    <label htmlFor="tr-password">Password *</label>
                    <div className="input-with-icon">
                      <input
                        id="tr-password"
                        type={showTeacherPassword ? "text" : "password"}
                        style={{ paddingLeft: "0.8rem" }}
                        placeholder="Minimum 8 characters"
                        value={teacherForm.password}
                        onChange={(e) =>
                          setTeacherForm({
                            ...teacherForm,
                            password: e.target.value,
                          })
                        }
                        required
                      />
                      <button
                        type="button"
                        className="input-icon-right"
                        aria-label={
                          showTeacherPassword
                            ? "Hide password"
                            : "Show password"
                        }
                        onClick={() => setShowTeacherPassword((prev) => !prev)}
                      >
                        <EyeIcon open={showTeacherPassword} />
                      </button>
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="tr-confirm-password">
                      Confirm Password *
                    </label>
                    <div className="input-with-icon">
                      <input
                        id="tr-confirm-password"
                        type={showTeacherConfirmPassword ? "text" : "password"}
                        style={{ paddingLeft: "0.8rem" }}
                        placeholder="Re-enter password"
                        value={teacherForm.confirmPassword}
                        onChange={(e) =>
                          setTeacherForm({
                            ...teacherForm,
                            confirmPassword: e.target.value,
                          })
                        }
                        required
                      />
                      <button
                        type="button"
                        className="input-icon-right"
                        aria-label={
                          showTeacherConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                        onClick={() =>
                          setShowTeacherConfirmPassword((prev) => !prev)
                        }
                      >
                        <EyeIcon open={showTeacherConfirmPassword} />
                      </button>
                    </div>
                  </div>
                </div>

                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={teacherForm.agreeTerms}
                    onChange={(e) =>
                      setTeacherForm({
                        ...teacherForm,
                        agreeTerms: e.target.checked,
                      })
                    }
                    required
                  />
                  <span>
                    I agree to the Terms &amp; Conditions and Privacy Policy,
                    and confirm that I am a verified teacher of the mentioned
                    school. *
                  </span>
                </label>

                <div className="step-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setTeacherStep(2)}
                  >
                    ← Previous
                  </button>
                  <button type="submit" className="btn-cocoa">
                    Proceed to Create Account →
                  </button>
                </div>
              </>
            )}
          </form>

          <div
            style={{
              marginTop: "1.25rem",
              textAlign: "center",
              fontSize: "0.92rem",
            }}
          >
            Already have an account?{" "}
            <button
              type="button"
              className="nav-btn"
              style={{ color: "var(--primary)", fontWeight: 600 }}
              onClick={onNavigateSignIn}
            >
              Login
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
