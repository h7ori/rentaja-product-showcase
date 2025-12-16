import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Car, 
  Smartphone, 
  CreditCard, 
  MapPin, 
  Calendar, 
  Shield, 
  Zap, 
  Users,
  Clock,
  Power,
  Lock,
  CheckCircle2,
  Bell,
  Settings,
  Bike
} from 'lucide-react';

interface PhoneScreenProps {
  children: React.ReactNode;
  title?: string;
}

const PhoneFrame = ({ children, title }: PhoneScreenProps) => {
  return (
    <div className="relative mx-auto w-[300px] h-[600px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
      {/* Phone notch */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-3xl z-10"></div>
      
      {/* Screen */}
      <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
        {/* Status bar */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 flex justify-between items-center">
          <span className="text-white font-semibold">{title || 'RentAja'}</span>
          <div className="flex gap-1 items-center text-white">
            <Bell className="w-4 h-4" />
          </div>
        </div>
        
        {/* Content */}
        <div className="h-[calc(100%-48px)] overflow-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

const HomeScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const vehicles = [
    {
      id: 1,
      type: 'car',
      name: 'Toyota Avanza 2023',
      description: '7 Penumpang • Manual',
      priceDaily: '250K',
      priceMonthly: '6.5JT',
      available: true
    },
    {
      id: 2,
      type: 'car',
      name: 'Honda Brio 2022',
      description: '5 Penumpang • Automatic',
      priceDaily: '200K',
      priceMonthly: '5.2JT',
      available: true
    },
    {
      id: 3,
      type: 'bike',
      name: 'Honda Beat 2022',
      description: 'Motor Matic',
      priceDaily: '50K',
      priceMonthly: '1.3JT',
      available: true
    },
    {
      id: 4,
      type: 'bike',
      name: 'Yamaha NMAX 2023',
      description: 'Motor Matic Premium',
      priceDaily: '75K',
      priceMonthly: '1.9JT',
      available: true
    },
    {
      id: 5,
      type: 'car',
      name: 'Mitsubishi Xpander 2023',
      description: '7 Penumpang • Automatic',
      priceDaily: '300K',
      priceMonthly: '7.8JT',
      available: false
    },
    {
      id: 6,
      type: 'bike',
      name: 'Honda Vario 2022',
      description: 'Motor Matic',
      priceDaily: '55K',
      priceMonthly: '1.4JT',
      available: true
    }
  ];

  const filteredVehicles = selectedCategory === 'all' 
    ? vehicles 
    : vehicles.filter(v => v.type === selectedCategory);

  return (
    <div className="p-4 bg-gray-50 min-h-full">
      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-sm p-3 mb-4 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-gray-400" />
        <input 
          type="text" 
          placeholder="Lokasi penjemputan..." 
          className="flex-1 outline-none text-sm"
          readOnly
        />
      </div>

      {/* Categories */}
      <div className="mb-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Badge 
            className={`px-4 py-2 cursor-pointer ${selectedCategory === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border'}`}
            onClick={() => setSelectedCategory('all')}
          >
            Semua
          </Badge>
          <Badge 
            className={`px-4 py-2 cursor-pointer ${selectedCategory === 'bike' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border'}`}
            onClick={() => setSelectedCategory('bike')}
          >
            Motor
          </Badge>
          <Badge 
            className={`px-4 py-2 cursor-pointer ${selectedCategory === 'car' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border'}`}
            onClick={() => setSelectedCategory('car')}
          >
            Mobil
          </Badge>
        </div>
      </div>

      {/* Vehicle Cards */}
      <div className="space-y-3">
        {filteredVehicles.map((vehicle) => (
          <div key={vehicle.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="h-32 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
              {vehicle.type === 'car' ? (
                <Car className="w-16 h-16 text-gray-400" />
              ) : (
                <Bike className="w-16 h-16 text-gray-400" />
              )}
            </div>
            <div className="p-3">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold">{vehicle.name}</h3>
                  <p className="text-sm text-gray-500">{vehicle.description}</p>
                </div>
                <Badge className={vehicle.available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}>
                  {vehicle.available ? 'Tersedia' : 'Disewa'}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500">Mulai dari</p>
                  <p className="font-bold text-blue-600">Rp {vehicle.priceDaily}<span className="text-sm">/hari</span></p>
                  <p className="text-xs text-gray-500">Rp {vehicle.priceMonthly}/bulan</p>
                </div>
                <Button 
                  size="sm" 
                  className={vehicle.available ? 'bg-blue-600' : 'bg-gray-400'}
                  disabled={!vehicle.available}
                >
                  {vehicle.available ? 'Sewa' : 'Tidak Tersedia'}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const BookingScreen = () => {
  return (
    <div className="p-4 bg-gray-50 min-h-full">
      <Card className="p-4 mb-4">
        <div className="flex gap-3 mb-4">
          <div className="w-20 h-20 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
            <Car className="w-10 h-10 text-gray-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold">Toyota Avanza 2023</h3>
            <p className="text-sm text-gray-500">7 Penumpang • Manual</p>
            <Badge className="bg-green-100 text-green-700 mt-1">Tersedia</Badge>
          </div>
        </div>
      </Card>

      <Card className="p-4 mb-4">
        <h4 className="font-semibold mb-3">Pilih Durasi Sewa</h4>
        <div className="space-y-3">
          <div className="border-2 border-blue-600 rounded-lg p-3 bg-blue-50">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="font-semibold">Harian</span>
              </div>
              <span className="font-bold text-blue-600">Rp 250K/hari</span>
            </div>
          </div>
          <div className="border rounded-lg p-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-gray-400" />
                <span>Bulanan</span>
              </div>
              <span className="font-bold">Rp 6.5JT/bulan</span>
            </div>
            <p className="text-xs text-green-600 mt-1">Hemat 13%</p>
          </div>
        </div>
      </Card>

      <Card className="p-4 mb-4">
        <h4 className="font-semibold mb-3">Tanggal Penyewaan</h4>
        <div className="flex gap-2">
          <div className="flex-1 border rounded-lg p-3">
            <p className="text-xs text-gray-500">Mulai</p>
            <p className="font-semibold">17 Des 2024</p>
          </div>
          <div className="flex-1 border rounded-lg p-3">
            <p className="text-xs text-gray-500">Selesai</p>
            <p className="font-semibold">20 Des 2024</p>
          </div>
        </div>
      </Card>

      <Card className="p-4 mb-4">
        <h4 className="font-semibold mb-2">Ringkasan Pembayaran</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">3 hari × Rp 250K</span>
            <span>Rp 750K</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Biaya layanan</span>
            <span>Rp 50K</span>
          </div>
          <div className="border-t pt-2 flex justify-between font-bold">
            <span>Total</span>
            <span className="text-blue-600">Rp 800K</span>
          </div>
        </div>
      </Card>

      <Button className="w-full bg-blue-600">Lanjut ke Pembayaran</Button>
    </div>
  );
};

const ActiveRentalScreen = () => {
  return (
    <div className="p-4 bg-gray-50 min-h-full">
      <Card className="p-4 mb-4 bg-gradient-to-br from-blue-600 to-blue-500 text-white">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-blue-100 text-sm mb-1">Sewa Aktif</p>
            <h3 className="font-bold">Toyota Avanza 2023</h3>
          </div>
          <Badge className="bg-white text-blue-600">Aktif</Badge>
        </div>
        <div className="flex gap-4 text-sm">
          <div>
            <p className="text-blue-100">Sisa Waktu</p>
            <p className="font-semibold">2 Hari 5 Jam</p>
          </div>
          <div>
            <p className="text-blue-100">Status Bayar</p>
            <p className="font-semibold">Lunas</p>
          </div>
        </div>
      </Card>

      <Card className="p-4 mb-4">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-5 h-5 text-blue-600" />
          <h4 className="font-semibold">Lokasi Kendaraan</h4>
        </div>
        <div className="h-32 bg-gray-200 rounded-lg flex items-center justify-center">
          <p className="text-gray-500">Peta Lokasi GPS</p>
        </div>
        <p className="text-sm text-gray-600 mt-2">Jl. Sudirman No. 123, Jakarta</p>
      </Card>

      <Card className="p-4 mb-4">
        <h4 className="font-semibold mb-3">Kontrol Kendaraan</h4>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="h-20 flex flex-col gap-2">
            <Lock className="w-6 h-6" />
            <span className="text-sm">Kunci</span>
          </Button>
          <Button variant="outline" className="h-20 flex flex-col gap-2">
            <Power className="w-6 h-6" />
            <span className="text-sm">Remote Start</span>
          </Button>
          <Button variant="outline" className="h-20 flex flex-col gap-2">
            <Zap className="w-6 h-6" />
            <span className="text-sm">Klakson</span>
          </Button>
          <Button variant="outline" className="h-20 flex flex-col gap-2">
            <Bell className="w-6 h-6" />
            <span className="text-sm">Notifikasi</span>
          </Button>
        </div>
      </Card>

      <Card className="p-4 bg-yellow-50 border-yellow-200">
        <div className="flex gap-2">
          <Shield className="w-5 h-5 text-yellow-600 flex-shrink-0" />
          <div>
            <p className="font-semibold text-sm text-yellow-900">Pembayaran Berikutnya</p>
            <p className="text-sm text-yellow-700">Jatuh tempo: 18 Des 2024</p>
            <Button size="sm" className="mt-2 bg-yellow-600">Bayar Sekarang</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

const PaymentScreen = () => {
  return (
    <div className="p-4 bg-gray-50 min-h-full">
      <Card className="p-4 mb-4">
        <h4 className="font-semibold mb-3">Metode Pembayaran</h4>
        <div className="space-y-2">
          <div className="border-2 border-blue-600 rounded-lg p-3 bg-blue-50 flex items-center gap-3">
            <CreditCard className="w-6 h-6 text-blue-600" />
            <div className="flex-1">
              <p className="font-semibold">Transfer Bank</p>
              <p className="text-xs text-gray-600">BCA, Mandiri, BNI</p>
            </div>
            <CheckCircle2 className="w-5 h-5 text-blue-600" />
          </div>
          <div className="border rounded-lg p-3 flex items-center gap-3">
            <Smartphone className="w-6 h-6 text-gray-400" />
            <div className="flex-1">
              <p className="font-semibold">E-Wallet</p>
              <p className="text-xs text-gray-600">GoPay, OVO, Dana</p>
            </div>
          </div>
          <div className="border rounded-lg p-3 flex items-center gap-3">
            <CreditCard className="w-6 h-6 text-gray-400" />
            <div className="flex-1">
              <p className="font-semibold">Kartu Kredit/Debit</p>
              <p className="text-xs text-gray-600">Visa, Mastercard</p>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-4 mb-4">
        <h4 className="font-semibold mb-3">Jadwal Pembayaran</h4>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white flex-shrink-0">1</div>
            <div className="flex-1">
              <p className="font-semibold text-sm">Pembayaran Pertama</p>
              <p className="text-xs text-gray-600">17 Des 2024 - Rp 800K</p>
              <Badge className="bg-green-100 text-green-700 mt-1">Lunas</Badge>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">2</div>
            <div className="flex-1">
              <p className="font-semibold text-sm">Pembayaran Kedua</p>
              <p className="text-xs text-gray-600">18 Des 2024 - Rp 250K</p>
              <Badge variant="outline">Menunggu</Badge>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-4 mb-4 bg-red-50 border-red-200">
        <div className="flex gap-2">
          <Power className="w-5 h-5 text-red-600 flex-shrink-0" />
          <div>
            <p className="font-semibold text-sm text-red-900">Sistem Keamanan Pembayaran</p>
            <p className="text-xs text-red-700 mt-1">
              Jika pembayaran tidak dilakukan sesuai jadwal, kendaraan akan dimatikan secara otomatis melalui sistem remote control.
            </p>
          </div>
        </div>
      </Card>

      <Button className="w-full bg-blue-600">Konfirmasi Pembayaran</Button>
    </div>
  );
};

export function ProductShowcase() {
  const [activeScreen, setActiveScreen] = useState('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-blue-600 text-white px-4 py-1">Product Showcase</Badge>
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            RentAja Mobile App
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Platform rental kendaraan modern dengan sistem pembayaran fleksibel dan kontrol remote vehicle yang inovatif
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 items-start mb-12">
          {/* Phone Mockup */}
          <div className="flex justify-center">
            <PhoneFrame>
              {activeScreen === 'home' && <HomeScreen />}
              {activeScreen === 'booking' && <BookingScreen />}
              {activeScreen === 'active' && <ActiveRentalScreen />}
              {activeScreen === 'payment' && <PaymentScreen />}
            </PhoneFrame>
          </div>

          {/* Feature Tabs */}
          <div>
            <Tabs defaultValue="home" onValueChange={setActiveScreen}>
              <TabsList className="grid w-full grid-cols-4 mb-4">
                <TabsTrigger value="home">Browse</TabsTrigger>
                <TabsTrigger value="booking">Booking</TabsTrigger>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="payment">Payment</TabsTrigger>
              </TabsList>

              <TabsContent value="home" className="space-y-4">
                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Car className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Browse Kendaraan</h3>
                      <p className="text-sm text-gray-600">
                        Pilih dari berbagai jenis kendaraan yang tersedia. Filter berdasarkan lokasi, tipe kendaraan, dan harga yang sesuai dengan kebutuhan Anda.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Lokasi Real-time</h3>
                      <p className="text-sm text-gray-600">
                        Lihat lokasi kendaraan yang tersedia di sekitar Anda dengan sistem GPS yang akurat dan update real-time.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Verifikasi Instan</h3>
                      <p className="text-sm text-gray-600">
                        Proses verifikasi dokumen yang cepat dan mudah menggunakan teknologi AI untuk keamanan maksimal.
                      </p>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="booking" className="space-y-4">
                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Flexible Booking</h3>
                      <p className="text-sm text-gray-600">
                        Pilih durasi sewa yang sesuai - harian atau bulanan. Sistem otomatis menghitung total biaya dengan transparan.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Harga Fleksibel</h3>
                      <p className="text-sm text-gray-600">
                        Dapatkan diskon untuk sewa jangka panjang. Hemat hingga 13% dengan paket bulanan.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Proteksi Lengkap</h3>
                      <p className="text-sm text-gray-600">
                        Setiap kendaraan dilindungi asuransi komprehensif untuk keamanan dan kenyamanan Anda.
                      </p>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="active" className="space-y-4">
                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Smartphone className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Remote Vehicle Control</h3>
                      <p className="text-sm text-gray-600">
                        Kontrol kendaraan Anda dari smartphone. Kunci/buka pintu, nyalakan mesin, dan aktifkan klakson dari jarak jauh.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">GPS Tracking</h3>
                      <p className="text-sm text-gray-600">
                        Pantau lokasi kendaraan secara real-time. Sistem GPS terintegrasi untuk keamanan dan monitoring.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                      <Bell className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Smart Notifications</h3>
                      <p className="text-sm text-gray-600">
                        Notifikasi otomatis untuk reminder pembayaran, status kendaraan, dan update penting lainnya.
                      </p>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="payment" className="space-y-4">
                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <CreditCard className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Multiple Payment Methods</h3>
                      <p className="text-sm text-gray-600">
                        Bayar dengan berbagai metode: transfer bank, e-wallet, atau kartu kredit/debit. Semua transaksi aman dan terenkripsi.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Scheduled Payments</h3>
                      <p className="text-sm text-gray-600">
                        Sistem pembayaran terjadwal untuk sewa harian/bulanan. Reminder otomatis sebelum jatuh tempo.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-red-50 border-red-200">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                      <Power className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2 text-red-900">Auto Vehicle Lock System</h3>
                      <p className="text-sm text-red-700">
                        <strong>Fitur Keamanan Utama:</strong> Jika pembayaran tidak dilakukan sesuai jadwal, sistem otomatis akan mematikan kendaraan secara remote untuk melindungi aset bisnis.
                      </p>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Key Features Grid */}
        <div className="mb-12">
          <h2 className="text-center font-bold text-2xl mb-8">Fitur Unggulan</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">IoT Integration</h3>
              <p className="text-sm text-gray-600">
                Teknologi IoT untuk remote control dan monitoring kendaraan real-time
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Secure Payment</h3>
              <p className="text-sm text-gray-600">
                Sistem pembayaran aman dengan enkripsi dan proteksi fraud detection
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Instant Booking</h3>
              <p className="text-sm text-gray-600">
                Booking dan aktivasi kendaraan langsung dalam hitungan menit
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">GPS Tracking</h3>
              <p className="text-sm text-gray-600">
                Pantau lokasi kendaraan 24/7 dengan teknologi GPS presisi tinggi
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-pink-600" />
              </div>
              <h3 className="font-semibold mb-2">24/7 Support</h3>
              <p className="text-sm text-gray-600">
                Tim customer support siap membantu kapan saja melalui chat atau telepon
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="font-semibold mb-2">Flexible Plans</h3>
              <p className="text-sm text-gray-600">
                Paket sewa harian atau bulanan dengan harga kompetitif dan diskon menarik
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}