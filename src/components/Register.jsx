import { Button, Form, FormGroup, Label, Input, Card, CardBody, CardHeader, FormFeedback } from 'reactstrap';
import { useEffect, useState } from 'react';
import axios from 'axios';


const initialValues = {
    ad: '',
    soyad: '',
    email: '',
    password: '',
};

const errorMessages = {
    ad: "Adınızı en az 3 karakter giriniz",
    soyad: "Soyadınızı en az 2 karakter giriniz",
    email: "Geçerli bir email adresi giriniz",
    password: "En az 8 karakter, en az 1 büyük harf, en az 1 küçük harf, en az 1 sayı ve en az 1 özel karakter içermelidir",
}

export default function Register(){
    const [formData, setFormData] = useState(initialValues );
    const [errors, setErrors] = useState({ ad: false, soyad: false, email: false, password: false });
    const [isValid, setIsValid] = useState(false);
    useEffect(() => {
        const isAdValid = formData.ad.trim().length >= 3;
        const isSoyadValid = formData.soyad.trim().length >= 2;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isEmailValid = emailRegex.test(formData.email);
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        const isPasswordValid = passwordRegex.test(formData.password);
        
        setErrors({
            ad: !isAdValid,
            soyad: !isSoyadValid,
            email: !isEmailValid,
            password: !isPasswordValid
        });

        setIsValid(isAdValid && isSoyadValid && isEmailValid && isPasswordValid);
    }, [formData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if(isValid){
            alert("Kayıt başarılı!");
            setFormData(initialValues);
            axios.post("http://localhost:3001/register")
        } else {
            alert("Lütfen formu doğru şekilde doldurun.");
        }
    };


    return (
        <div className="d-flex justify-content-center align-items-center vh-100">
            <Card className="shadow-sm" style={{ maxWidth: '400px', width: '100%' }}>
                <CardHeader>
                    <h3 className="text-center">Kayıt Ol</h3>
                </CardHeader>
                <CardBody>
                    <Form onSubmit={handleSubmit}>
                        <FormGroup>
                            <Label for="ad">
                            Ad:
                            </Label>
                            <Input
                            id="ad"
                            name="ad"
                            placeholder="Adınızı Giriniz:"
                            type="text"
                            onChange={handleChange}
                            value={formData.ad}
                            invalid={errors.ad}
                            valid={!errors.ad}
                            />
                        </FormGroup>
                        {errors.ad && <FormFeedback>{errorMessages.ad}</FormFeedback>}
                        <FormGroup>
                            <Label for="soyad">
                            Soyad:
                            </Label>
                            <Input
                            id="soyad"
                            name="soyad"
                            placeholder="Soyadınızı Giriniz:"
                            type="text"
                            onChange={handleChange}
                            value={formData.soyad}
                            invalid={errors.soyad}
                            valid={!errors.soyad}
                            />
                        </FormGroup>
                        {errors.soyad && <FormFeedback>{errorMessages.soyad}</FormFeedback>}
                        <FormGroup>
                            <Label for="email">
                            Email:
                            </Label>
                            <Input
                            id="email"
                            name="email"
                            placeholder="Emailinizi Giriniz:"
                            type="email"
                            onChange={handleChange}
                            value={formData.email}
                            invalid={errors.email}
                            valid={!errors.email}
                            />
                        </FormGroup>
                        {errors.email && <FormFeedback>{errorMessages.email}</FormFeedback>}
                        <FormGroup>
                            <Label for="password">
                            Şifreniz:
                            </Label>
                            <Input
                            id="password"
                            name="password"
                            placeholder="Şifrenizi Giriniz:"
                            type="password"
                            onChange={handleChange}
                            value={formData.password}
                            invalid={errors.password}
                            valid={!errors.password}
                            />
                            </FormGroup>
                        {errors.password && <FormFeedback>{errorMessages.password}</FormFeedback>}
                        <Button disabled={!isValid} color="primary" block type="submit">
                            Kayıt Ol
                        </Button>
                    </Form>
                </CardBody>
            </Card>
        </div>
    );
}