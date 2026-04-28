import { useState } from 'react';
import { Button, Card, CardBody, CardHeader, Form, FormGroup, Input, Label } from 'reactstrap';
import { updateUserPassword } from './usersDb';

export default function ResetPassword({ onLoginClick }){
    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const success = updateUserPassword(email, newPassword);
        
        if (success) {
            setError('');
            setMessage('Şifreniz başarıyla güncellendi! Giriş sayfasına yönlendiriliyorsunuz...');
            
            setTimeout(() => {
                onLoginClick();
            }, 2000);
        } else {
            setError('Bu e-posta adresine ait bir hesap bulunamadı.');
            setMessage('');
        }
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100">
            <Card className='shadow-sm' style={{ maxWidth: '400px', width: '100%' }}>
                <CardHeader className='text-center'>Şifre Sıfırla</CardHeader>
                <CardBody>
                    <Form onSubmit={handleSubmit}>
                        <FormGroup>
                            <Label for='reset-email'>Kayıtlı Email Adresiniz</Label>
                            <Input id='reset-email' type='email' value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </FormGroup>
                        <FormGroup>
                            <Label for='new-password'>Yeni Şifre</Label>
                            <Input id='new-password' type='password' value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                        </FormGroup>
                        {error && <p className="text-danger text-center fw-medium">{error}</p>}
                        {message && <p className="text-success text-center fw-medium">{message}</p>}
                        <Button color='primary' block type='submit'>Şifreyi Güncelle</Button>
                    </Form>
                    <div className="text-center mt-3">
                        <p className="mb-0"><span className="text-primary fw-bold" style={{ cursor: 'pointer' }} onClick={onLoginClick}>Giriş Sayfasına Dön</span></p>
                    </div>
                </CardBody>
            </Card>
        </div>
    )
}
