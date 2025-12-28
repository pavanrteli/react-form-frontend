import react from 'react';
import "bootstrap/dist/css/bootstrap.min.css"
import styles from "./Register.module.css"
import Header from '../header/Header';

export default function Register() {
    const [form, setForm] = react.useState({
        name: "",
        address: "",
        phoneNo: "",
        emailId: "",
        password: ""
    });

    const [error, setError] = react.useState({
        nameError: "",
        addressError: "",
        phoneNoError: "",
        emailIdError: "",
        passwordError: ""

    });

    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

    const handleChange = (e) => {
        const { name, value } = e.target;

        switch (name) {
            case 'name':
                if (!value) {
                    setError({ ...error, nameError: "Name is required" })
                } else if (value.length < 3) {
                    console.log("inside length check")
                    setError({ ...error, nameError: "Name must be at least 3 characters long" })
                } else {
                    setError({ ...error, nameError: "" })
                }
                break

            case 'address':
                if (!value) {
                    setError({ ...error, addressError: "Address is required" });
                } else {
                    setError({ ...error, addressError: "" });
                }
                break

            case 'phoneNo':
                if (!value) {
                    setError({ ...error, phoneNoError: "Phone Number is required" });
                }
                else if (value.length !== 10) {
                    setError({ ...error, phoneNoError: "Phone Number must be 10 digits" });
                } else {
                    setError({ ...error, phoneNoError: "" });
                }
                break

            case 'emailId':
                if (!value) {
                    setError({ ...error, emailIdError: "Email Id is required" });
                } else if (!regex.test(value)) {
                    setError({ ...error, emailIdError: "This is not a valid email format" });
                } else {
                    setError({ ...error, emailIdError: "" });
                }
                break

            case 'password':
                if (!value) {
                    setError({ ...error, passwordError: "Password is required" });
                } else if (!(value.length >= 8 && value.length <= 12)) {
                    setError({ ...error, passwordError: "Password must be 8-12 characters long" });
                }
                else {
                    setError({ ...error, passwordError: "" });
                }
                break
        }

        setForm({
            ...form,
            [name]: value
        })
        // console.log(form);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (error.nameError || error.addressError || error.phoneNoError || error.emailIdError || error.passwordError) {
            alert("Please fix the errors in the form before submitting.");
            return;
        }
        try {
            const response = await fetch("http://127.0.0.1:5000/userapi", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: form.name,
                    address: form.address,
                    phoneNo: form.phoneNo,
                    email: form.emailId,
                    password: form.password
                })
            });

            if (!response.ok) {
                throw new Error("Network response was not ok");
            } else {
                alert("User registered successfully");
                console.log("Response ", response);
            }
            setForm({
                name: "",
                address: "",
                phoneNo: "",
                emailId: "",
                password: ""
            });
        } catch (err) {
            console.log("Error ", err);
            alert("An error occurred while registering the user");
        }

    }

    return (
        <>
            <Header />
            <form onSubmit={handleSubmit} className={styles.formContent}>
                <div style={{ textAlign: "left", width: '90%' }}>
                    <label htmlFor="name">Name</label>
                    <br />
                    <input type="text" style={{ width: '100%' }} name='name' value={form.name} onChange={handleChange} />
                    {console.log("nameError ", form.nameError)}
                    {error.nameError && <span style={{ color: 'red' }}>{error.nameError}</span>}
                </div>

                <div style={{ textAlign: "left", width: '90%' }}>
                    <label htmlFor="address" style={{ textAlign: "left" }}>Address</label>
                    <br />
                    <input type="text" style={{ width: '100%' }} name='address' value={form.address} onChange={handleChange} />
                    {error.addressError && <span style={{ color: 'red' }}>{error.addressError}</span>}
                </div>

                <div style={{ textAlign: "left", width: '90%' }}>
                    <label htmlFor="phoneNo" style={{ textAlign: "start" }}>Phone No</label>
                    <br />
                    <input type="number" style={{ width: '100%' }} name='phoneNo' value={form.phoneNo} onChange={handleChange} />
                    {error.phoneNoError && <span style={{ color: 'red' }}>{error.phoneNoError}</span>}
                </div>

                <div style={{ textAlign: "left", width: '90%' }}>
                    <label htmlFor="emailId" style={{ textAlign: "start" }}>Email Id</label>
                    <br />
                    <input type="text" style={{ width: '100%' }} name='emailId' value={form.emailId} onChange={handleChange} />
                    {error.emailIdError && <span style={{ color: 'red' }}>{error.emailIdError}</span>}
                </div>

                <div style={{ textAlign: "left", width: '90%' }}>
                    <label htmlFor="password" style={{ textAlign: "start" }}>Password</label>
                    <br />
                    <input type="text" style={{ width: '100%' }} name='password' value={form.password} onChange={handleChange} />
                    {error.passwordError && <span style={{ color: 'red' }}>{error.passwordError}</span>}
                </div>

                <div style={{ width: "90%" }}>
                    <button type='submit' style={{ backgroundColor: 'brown', width: "100%" }}>Register</button>
                </div>

                < div>
                    <p><span style={{ color: 'blue' }}>Login</span> with your existing account</p>
                </div>
            </form>
        </>
    )
}