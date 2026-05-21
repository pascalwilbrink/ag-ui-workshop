import type { Meta, StoryObj } from '@storybook/angular';
import { MortgageOffer } from './mortgage-offer';

const meta: Meta<MortgageOffer> = {
  title: 'Components/MortgageOffer',
  component: MortgageOffer,
  tags: ['autodocs'],
  args: {
    buyingTogether: false,
    incomeA: 65000,
    incomeB: 0,
    termYears: 30,
    mortgageType: 'annuity',
  },
  argTypes: {
    termYears: { control: { type: 'select' }, options: [10, 20, 30] },
    mortgageType: { control: { type: 'select' }, options: ['annuity', 'linear'] },
  },
};

export default meta;
type Story = StoryObj<MortgageOffer>;

export const AnnuitySingle: Story = {
  name: 'Annuity – single buyer',
  args: {
    buyingTogether: false,
    incomeA: 65000,
    incomeB: 0,
    termYears: 30,
    mortgageType: 'annuity',
  },
};

export const LinearSingle: Story = {
  name: 'Linear – single buyer',
  args: {
    buyingTogether: false,
    incomeA: 65000,
    incomeB: 0,
    termYears: 30,
    mortgageType: 'linear',
  },
};

export const AnnuityTogether: Story = {
  name: 'Annuity – buying together',
  args: {
    buyingTogether: true,
    incomeA: 65000,
    incomeB: 52000,
    termYears: 20,
    mortgageType: 'annuity',
  },
};

export const ShortTerm: Story = {
  name: '10-year term',
  args: {
    buyingTogether: false,
    incomeA: 90000,
    incomeB: 0,
    termYears: 10,
    mortgageType: 'linear',
  },
};
