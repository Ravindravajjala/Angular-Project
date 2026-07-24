import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App implements OnInit {
  private http = inject(HttpClient);
  protected title = 'Trustspot';
  protected members = signal<{
  adminId: number;
  lastName: string;
  FirstName: string ;
}[]>([]);

  ngOnInit(): void {
    this.http.get<unknown>('https://localhost:44382/api/Admin/GetAllAdmins').subscribe({
      next: (response) => {
        console.log('API response:', response);
        this.members.set(this.extractMembers(response));
      },
      error: (err) => console.log(err),
      complete: () => console.log('Request completed'),
    });
  }

  private extractMembers(response: unknown): {adminId: number, lastName: string; FirstName: string ;}[] {
    const normalize = (item: Record<string, any>) => {
    
      const firstName =
        item['FirstName'] ?? item['firstName'] ?? item['name'] ?? item['Name'] ?? item['givenName'] ?? item['first_name'] ?? '';
      const lastName =
        item['LastName'] ?? item['lastName'] ?? item['name'] ?? item['Name'] ?? item['familyName'] ?? item['last_name'] ?? '';
      const adminId = item['adminId'] ?? item['id'] ?? item['AdminId'] ?? 0;

      return { adminId: adminId, lastName: lastName ?? '' , FirstName: firstName ?? ''};
    };

    if (Array.isArray(response)) {
      return (response as any[]).map((i) => normalize(i));
    }

    if (typeof response === 'object' && response !== null) {
      const payload = response as Record<string, unknown>;
      const nested = payload['data'] ?? payload['result'] ?? payload['items'] ?? payload['value'];

      if (Array.isArray(nested)) {
        return (nested as any[]).map((i) => normalize(i as Record<string, any>));
      }
    }

    return [];
  }

  
}
