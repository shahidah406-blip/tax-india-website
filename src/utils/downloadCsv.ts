import type {ProjectItem} from '../data/profile';

type CsvKey = NonNullable<ProjectItem['csvKey']>;

const TEMPLATES: Record<CsvKey, {filename: string; content: string}> = {
  'wps-payroll': {
    filename: 'sample_wps_payroll_reconciliation_template.csv',
    content: [
      'Employee_ID,Department,Basic_Salary,Allowances,Overtime,Deductions,Net_Payable,WPS_Status,Ledger_Posted,Notes',
      'EMP-001,Kitchen Operations,0.00,0.00,0.00,0.00,0.00,Pending,No,Anonymised sample row — replace with actual figures',
      'EMP-002,Front of House,0.00,0.00,0.00,0.00,0.00,Pending,No,Verify bank IBAN before SIF upload',
      'EMP-003,Logistics & Supply,0.00,0.00,0.00,0.00,0.00,Pending,No,Cross-check approved leave deductions',
      'TOTAL,All Departments,0.00,0.00,0.00,0.00,0.00,Control Total,Check,Must match QuickBooks Payroll Clearing Account',
    ].join('\n'),
  },
  'gstr-2b': {
    filename: 'sample_gstr2b_purchase_register_matching.csv',
    content: [
      'Invoice_Date,Supplier_GSTIN,Invoice_No,Books_Taxable,Portal_Taxable,CGST_Diff,SGST_Diff,IGST_Diff,Match_Status,Action_Required',
      'YYYY-MM-DD,18XXXXX0000X1Z0,INV-001,0.00,0.00,0.00,0.00,0.00,Matched,Eligible for ITC in GSTR-3B',
      'YYYY-MM-DD,18XXXXX0000X1Z1,INV-002,0.00,0.00,0.00,0.00,0.00,Missing in 2B,Follow up with supplier before filing',
      'YYYY-MM-DD,18XXXXX0000X1Z2,INV-003,0.00,0.00,0.00,0.00,0.00,Value Variance,Verify credit note or invoice rounding',
    ].join('\n'),
  },
  'inventory-variance': {
    filename: 'sample_inventory_valuation_variance_sheet.csv',
    content: [
      'Item_Code,Category,Unit,Opening_Qty,Purchases_Qty,Transfers_Out,Closing_Book_Qty,Physical_Count_Qty,Qty_Variance,Unit_Cost,Variance_Value,Remarks',
      'ITM-101,Dry Goods,kg,0,0,0,0,0,0,0.00,0.00,Anonymised template row',
      'ITM-102,Beverages,units,0,0,0,0,0,0,0.00,0.00,Check transfer voucher date cutoff',
      'ITM-103,Packaging,packs,0,0,0,0,0,0,0.00,0.00,Verify wastage log entries',
    ].join('\n'),
  },
  'bank-reconciliation': {
    filename: 'sample_bank_reconciliation_schedule.csv',
    content: [
      'Reconciliation_Section,Date,Reference,Description,Amount,Cleared_Status,Follow_Up_Owner',
      'Balance as per Bank Statement,YYYY-MM-DD,STMT-END,Closing statement balance,0.00,Verified,Accountant',
      'Add: Deposits in Transit,YYYY-MM-DD,DEP-001,Undeposited receipt clearing next business day,0.00,Pending,Accounts Executive',
      'Less: Unpresented Cheques,YYYY-MM-DD,CHQ-001,Issued supplier cheque awaiting clearance,0.00,Pending,Accounts Executive',
      'Balance as per Books (GL),YYYY-MM-DD,GL-1010,Must tie to QuickBooks/Tally bank ledger,0.00,Reconciled,Senior Management',
    ].join('\n'),
  },
  'statutory-calendar': {
    filename: 'sample_tds_epf_esi_compliance_calendar.csv',
    content: [
      'Compliance_Item,Period,Due_Date,Deducted_Amount,Employer_Share,Challan_No,Payment_Date,Filing_Status,Acknowledgement_Ref',
      'GSTR-1 Return,Monthly,11th of Next Month,0.00,0.00,N/A,YYYY-MM-DD,Pending,Add portal ARN',
      'EPF / ESI Contribution,Monthly,15th of Next Month,0.00,0.00,CH-0000,YYYY-MM-DD,Pending,Save ECR receipt',
      'GSTR-3B Return,Monthly,20th of Next Month,0.00,0.00,CH-0000,YYYY-MM-DD,Pending,Reconciled with GSTR-2B',
      'TDS Payment & Return,Quarterly,As Applicable,0.00,0.00,CH-0000,YYYY-MM-DD,Pending,Verify Form 26Q/24Q acknowledgement',
    ].join('\n'),
  },
};

export function downloadSampleCsv(key: CsvKey): void {
  const template = TEMPLATES[key];
  const blob = new Blob([template.content], {type: 'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', template.filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
