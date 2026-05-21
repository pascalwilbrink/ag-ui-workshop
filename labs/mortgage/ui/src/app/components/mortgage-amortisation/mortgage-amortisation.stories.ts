import type { Meta, StoryObj } from '@storybook/angular';
import { MortgageAmortisation } from './mortgage-amortisation';

const meta: Meta<MortgageAmortisation> = {
  title: 'Components/MortgageAmortisation',
  component: MortgageAmortisation,
  tags: ['autodocs'],
  args: {
    mortgageAmount: 350000,
    termYears: 30,
    mortgageType: 'annuity',
  },
  argTypes: {
    mortgageAmount: { control: { type: 'number', min: 50000, max: 1000000, step: 10000 } },
    termYears: { control: { type: 'select' }, options: [10, 20, 30] },
    mortgageType: { control: { type: 'select' }, options: ['annuity', 'linear'] },
  },
};

export default meta;
type Story = StoryObj<MortgageAmortisation>;

export const Annuity30: Story = {
  name: 'Annuity – 30 years',
  args: { mortgageAmount: 350000, termYears: 30, mortgageType: 'annuity' },
};

export const Linear30: Story = {
  name: 'Linear – 30 years',
  args: { mortgageAmount: 350000, termYears: 30, mortgageType: 'linear' },
};

export const Annuity20: Story = {
  name: 'Annuity – 20 years',
  args: { mortgageAmount: 350000, termYears: 20, mortgageType: 'annuity' },
};

export const ShortTerm: Story = {
  name: '10-year term',
  args: { mortgageAmount: 200000, termYears: 10, mortgageType: 'annuity' },
};

export const HighAmount: Story = {
  name: 'High mortgage amount',
  args: { mortgageAmount: 700000, termYears: 30, mortgageType: 'annuity' },
};
