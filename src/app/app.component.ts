import { Component, OnInit } from '@angular/core';

interface AccountRow {
  label: string;
  consumerId: string;
  currentBalance: string;
  status: 'loading' | 'loaded' | 'error';
  message?: string;
}

interface ApiAccount {
  data?: {
    consumer_id?: string;
    current_balance?: string;
  };
}

interface BackendAccountResult {
  label: string;
  response?: ApiAccount[];
  error?: string;
}

const BACKEND_ENDPOINT = 'https://e-bill-kappa.vercel.app/api/consumers';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'Electric Bill Accounts';
  accounts: AccountRow[] = [
    { label: 'New Wala', consumerId: '—', currentBalance: '—', status: 'loading' },
    { label: 'Purna Ghar Wala', consumerId: '—', currentBalance: '—', status: 'loading' }
  ];

  ngOnInit(): void {
    void this.loadAccounts();
  }

  async loadAccounts(): Promise<void> {
    this.accounts = this.accounts.map((account) => ({
      ...account,
      consumerId: '—',
      currentBalance: '—',
      status: 'loading',
      message: undefined
    }));

    try {
      const response = await fetch(BACKEND_ENDPOINT);
      if (!response.ok) {
        throw new Error(`Backend returned HTTP ${response.status}.`);
      }

      const results = await response.json() as BackendAccountResult[];
      this.accounts = results.map(({ label, response: apiResponse, error }) => {
        const account = apiResponse?.[0]?.data;
        return {
          label,
          consumerId: account?.consumer_id ?? 'Unavailable',
          currentBalance: account?.current_balance ?? 'Unavailable',
          status: account?.consumer_id && account?.current_balance ? 'loaded' : 'error',
          message: error ?? (account ? undefined : 'No account data returned')
        };
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to load account details.';
      this.accounts = this.accounts.map((account) => ({
        ...account,
        status: 'error',
        message
      }));
    }
  }
}
