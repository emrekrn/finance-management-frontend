import { ACC_TYPE } from '../enums';

export interface CognitoToken {
  username: string;
  'cognito:groups': ACC_TYPE[];
  token: string;
}
