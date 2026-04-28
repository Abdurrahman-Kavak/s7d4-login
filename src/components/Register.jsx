import { Button, Form, FormGroup, Label, Input, Card, CardBody, CardHeader, FormFeedback } from 'reactstrap';
import { useEffect, useState } from 'react';
import { addUser } from './usersDb';


const initialValues = {
    ad: '',
    soyad: '',
    email: '',
    password: '',
    termsAccepted: false,
};

const errorMessages = {
    ad: "Adınızı en az 3 karakter giriniz",
    soyad: "Soyadınızı en az 2 karakter giriniz",
    email: "Geçerli bir email adresi giriniz",
    password: "En az 8 karakter, en az 1 büyük harf, en az 1 küçük harf, en az 1 sayı ve en az 1 özel karakter içermelidir",
}

export default function Register({ onLoginClick }){
    const [formData, setFormData] = useState(initialValues);
    const [errors, setErrors] = useState({ ad: false, soyad: false, email: false, password: false });
    const [isValid, setIsValid] = useState(false);
    const [authError, setAuthError] = useState(false);
    useEffect(() => {
        const isAdValid = formData.ad.trim().length >= 3;
        const isSoyadValid = formData.soyad.trim().length >= 2;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isEmailValid = emailRegex.test(formData.email);
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        const isPasswordValid = passwordRegex.test(formData.password);
        
        setErrors({
            ad: formData.ad.length > 0 ? !isAdValid : false,
            soyad: formData.soyad.length > 0 ? !isSoyadValid : false,
            email: formData.email.length > 0 ? !isEmailValid : false,
            password: formData.password.length > 0 ? !isPasswordValid : false
        });

        setIsValid(isAdValid && isSoyadValid && isEmailValid && isPasswordValid && formData.termsAccepted);
    }, [formData]);

    const handleChange = (e) => {
        const { name, value, checked, type } = e.target;
        setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
        setAuthError(false); 
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if(isValid){
            addUser(formData);
            alert("Kayıt başarılı!");
            setFormData(initialValues);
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
                            valid={formData.ad.length > 0 && !errors.ad}
                            />
                            {errors.ad && <FormFeedback>{errorMessages.ad}</FormFeedback>}
                        </FormGroup>
                        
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
                            valid={formData.soyad.length > 0 && !errors.soyad}
                            />
                            {errors.soyad && <FormFeedback>{errorMessages.soyad}</FormFeedback>}
                        </FormGroup>
                    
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
                            valid={formData.email.length > 0 && !errors.email}
                            />
                            {errors.email && <FormFeedback>{errorMessages.email}</FormFeedback>}
                        </FormGroup>
    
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
                            valid={formData.password.length > 0 && !errors.password}
                            />
                            {errors.password && <FormFeedback>{errorMessages.password}</FormFeedback>}
                        </FormGroup>
                        <FormGroup check className="mb-3">
                            <Input
                            id="termsAccepted"
                            name="termsAccepted"
                            type="checkbox"
                            onChange={handleChange}
                            checked={formData.termsAccepted}
                            />
                            <Label for="termsAccepted" check>
                                Şartları kabul ediyorum
                            </Label>
                        </FormGroup>
                        {authError && <p className="text-danger text-center fw-medium">Email ya da şifre yanlış</p>}
                        <Button disabled={!isValid} color="primary" block type="submit">
                            Kayıt Ol
                        </Button>
                    </Form>
                    <p style={{ fontSize: '13px', color: 'gray', fontStyle: 'italic', marginBottom: '15px' }}>
                            *Adınız en az 3 karakter içermelidir. <br />
                            *Soyadınız en az 2 karakter içermelidir. <br />
                            *Email adresiniz geçerli bir formatta olmalıdır <br />(örneğin: ornek@a.c) <br />
                            *Şifreniz en az 8 karakter, en az 1 büyük harf, 1 küçük harf ve 1 rakam içermelidir. <br />
                            *Şartları kabul etmeden kayıt olamazsınız.
                        </p>
                    <div className="text-center mt-3">
                        <p className="mb-0">Zaten hesabınız var mı? <span className="text-primary fw-bold" style={{ cursor: 'pointer' }} onClick={onLoginClick}>Giriş Yapın</span></p>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
}