import { useState, useEffect } from 'react';
import { Button, Card, CardBody, CardHeader, Form, FormGroup, Input, Label, FormFeedback } from 'reactstrap';
import { getUsers } from './usersDb';

const initialValues = {
    email: '',
    password: '',
    termsAccepted: false,
};

const errorMessages = {
    email: "Geçerli bir email adresi giriniz",
    password: "En az 8 karakter, en az 1 büyük harf, en az 1 küçük harf, en az 1 sayı ve en az 1 özel karakter içermelidir",
}

export default function Login({ onLoginSuccess, onRegisterClick, onResetClick }){
    const [formData, setFormData] = useState(initialValues);
    const [errors, setErrors] = useState({ email: false, password: false });
    const [isValid, setIsValid] = useState(false);
    const [authError, setAuthError] = useState(false);

    useEffect(() => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isEmailValid = emailRegex.test(formData.email);
        
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        const isPasswordValid = passwordRegex.test(formData.password);
        
        setErrors({
            email: formData.email.length > 0 ? !isEmailValid : false,
            password: formData.password.length > 0 ? !isPasswordValid : false
        });
        
        setIsValid(isEmailValid && isPasswordValid && formData.termsAccepted);
    }, [formData]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({ ...formData, [name]: type  === 'checkbox' ? checked : value });
        setAuthError(false); 
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const users = getUsers();
        const user = users.find(u => u.email === formData.email && u.password === formData.password);
        
        if (user) {
            setFormData(initialValues);
            if(onLoginSuccess) onLoginSuccess();
        } else {
            setAuthError(true);
        }
    };

    return(
        <div className="d-flex justify-content-center align-items-center vh-100">
            <Card className='shadow-sm' style={{ maxWidth: '400px', width: '100%' }}>
                <CardHeader className='text-center'>Giriş Yap</CardHeader>
                <CardBody>
                    <Form onSubmit={handleSubmit}>
                        <FormGroup>
                            <Label for='email'>Email</Label>
                            <Input 
                            id='email'
                            name='email'
                            placeholder='Emailinizi Giriniz:'
                            type='email'
                            onChange={handleChange}
                            value={formData.email}
                            invalid={errors.email}
                            valid={formData.email.length > 0 && !errors.email}
                            />
                            {errors.email && <FormFeedback>{errorMessages.email}</FormFeedback>}
                        </FormGroup>
                        <FormGroup>
                            <Label for='password'>Şifre</Label>
                            <Input 
                            id='password' 
                            name='password' 
                            placeholder='Şifrenizi Giriniz:' 
                            type='password' 
                            onChange={handleChange}
                            value={formData.password}
                            invalid={errors.password}
                            valid={formData.password.length > 0 && !errors.password}
                            />
                            {errors.password && <FormFeedback>{errorMessages.password}</FormFeedback>}
                        </FormGroup>
                        <FormGroup check className="mb-3">
                            <Input 
                            id='termsAccepted' 
                            name='termsAccepted' 
                            type='checkbox' 
                            onChange={handleChange}
                            checked={formData.termsAccepted}
                            />
                            <Label for='termsAccepted' check>Şartları kabul ediyorum</Label>
                        </FormGroup>
                        {authError && <p className="text-danger text-center fw-medium">Email ya da şifre yanlış</p>}
                        <Button disabled={!isValid} color='primary' block type='submit'>Giriş Yap</Button>
                    </Form>
                    <div className="text-center mt-3">
                        <p className="mb-0">Şifrenizi mi unuttunuz? <span className="text-primary fw-bold" style={{ cursor: 'pointer' }} onClick={onResetClick}>Şifrenizi sıfırlayın</span></p>
                        <p className="mb-0">Hesabınız yok mu? <span className="text-primary fw-bold" style={{ cursor: 'pointer' }} onClick={onRegisterClick}>Kayıt Olun</span></p>
                    </div>
                </CardBody>
            </Card>
        </div>
    )
}
