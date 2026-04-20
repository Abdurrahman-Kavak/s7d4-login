import { Button, Card, CardBody, CardHeader } from 'reactstrap';

export default function Success({ onLogout }) {
    return (
        <div className="d-flex justify-content-center align-items-center vh-100">
            <Card className='shadow-sm' style={{ maxWidth: '400px', width: '100%' }}>
                <CardHeader className='text-center bg-success text-white'>Başarılı!</CardHeader>
                <CardBody className='text-center'>
                    <h4 className="mt-3 mb-4">Sisteme başarıyla giriş yaptınız.</h4>
                    <Button color='secondary' onClick={onLogout}>Çıkış Yap</Button>
                </CardBody>
            </Card>
        </div>
    )
}