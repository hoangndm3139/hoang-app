interface LoginResponse {
  token: string;
  user_email: string;
  user_nicename: string;
  user_display_name: string;
}

interface LoginParams {
  username: string;
  password: string;
}
