import { ACC_TYPE } from '../enums';

export interface User {
  username: string;
  accTypes: ACC_TYPE[];
  accessToken?: string;
}
