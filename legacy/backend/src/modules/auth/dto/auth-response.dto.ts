export class AuthResponseDto {
  id!: string;
  email!: string;
  name!: string;
  hometown?: string;
  accessToken!: string;
  refreshToken?: string;
}
