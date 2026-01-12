import { IsString, Matches } from 'class-validator';

export class CreateTeamDto {
  @IsString()
  name: string;

  @IsString()
  @Matches(/^[a-z0-9-]+$/, {
    message: 'Subdomain must be lowercase and URL-Safe',
  })
  subdomain: string;
}
