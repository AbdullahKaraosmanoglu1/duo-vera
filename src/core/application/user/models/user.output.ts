// API'ye döneceğimiz "safe" user çıktısı
export interface UserOutput {
  id: string;
  email: string;
  name: string;
  createdAt?: Date;
  updatedAt?: Date;
}
// password gibi hassas bilgileri içermemeli
// DTO değil, sadece çıktı tipi
