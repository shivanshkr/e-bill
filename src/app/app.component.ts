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

interface PostpaidConsumerRow {
  consumerId: string;
  billAmount: string;
  billMonth: string;
  billDate: string;
  status: 'loading' | 'loaded' | 'error';
  message?: string;
}

interface PostpaidConsumerApi {
  scno?: string;
  outStandingAmt?: number | string;
  billMonth?: string;
  billIssueDate?: string;
}

const CONSUMERS_ENDPOINT = '/api/consumers';
const POSTPAID_CONSUMERS_ENDPOINT = '/api/postpaid-consumers';
const EMPTY_CONSUMER: PostpaidConsumerRow = {
  consumerId: '—',
  billAmount: '—',
  billMonth: '—',
  billDate: '—',
  status: 'loading'
};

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
  consumer: PostpaidConsumerRow = EMPTY_CONSUMER;

  ngOnInit(): void {
    void this.loadAccounts();
  }

  async loadAll(): Promise<void> {
    await Promise.all([this.loadOldAccounts(), this.loadPostpaidConsumer()]);
  }

  async loadAccounts(): Promise<void> {
    await this.loadAll();
  }

  async loadOldAccounts(): Promise<void> {
    this.accounts = this.accounts.map((account) => ({
      ...account,
      consumerId: '—',
      currentBalance: '—',
      status: 'loading',
      message: undefined
    }));

    try {
      const response = await fetch(CONSUMERS_ENDPOINT);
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

  async loadPostpaidConsumer(): Promise<void> {
    this.consumer = { ...EMPTY_CONSUMER };

    try {
      const response = await fetch(POSTPAID_CONSUMERS_ENDPOINT);
      if (!response.ok) {
        throw new Error(`Backend returned HTTP ${response.status}.`);
      }

      const account = await response.json() as PostpaidConsumerApi;
      this.consumer = {
        consumerId: account.scno ?? 'Unavailable',
        billAmount: account.outStandingAmt?.toString() ?? 'Unavailable',
        billMonth: account.billMonth ?? 'Unavailable',
        billDate: account.billIssueDate ?? 'Unavailable',
        status: account.scno ? 'loaded' : 'error',
        message: account.scno ? undefined : 'No postpaid consumer data returned'
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to load account details.';
      this.consumer = {
        ...this.consumer,
        status: 'error',
        message
      };
    }
  }
}
