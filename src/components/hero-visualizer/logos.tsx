import React from 'react';

// --- STORAGE ---

export const SnowflakeLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2.5L12 7.5M12 16.5L12 21.5" stroke="#29B5E8" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 12L16.33 9.5M7.67 14.5L12 12" stroke="#29B5E8" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 12L7.67 9.5M16.33 14.5L12 12" stroke="#29B5E8" strokeWidth="2" strokeLinecap="round"/>
    <path d="M3.5 7L7.5 9.5M16.5 14.5L20.5 17" stroke="#29B5E8" strokeWidth="2" strokeLinecap="round"/>
    <path d="M20.5 7L16.5 9.5M7.5 14.5L3.5 17" stroke="#29B5E8" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export const DatabricksLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M3 13L12 18L21 13" stroke="#FF3621" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M12 18V9" stroke="#FF3621" strokeWidth="2" strokeLinecap="round"/>
    <path d="M3 8L12 3L21 8" stroke="#FF3621" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M12 9L20 5" stroke="#FF3621" strokeWidth="1.5"/>
    <path d="M4 5L12 9" stroke="#FF3621" strokeWidth="1.5"/>
  </svg>
);

export const BigQueryLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#669DF6" strokeWidth="2"/>
    <path d="M14.5 9.5L9.5 14.5M9.5 9.5L14.5 14.5" stroke="#669DF6" strokeWidth="2" strokeLinecap="round"/>
    <path d="M17 17L20 20" stroke="#669DF6" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export const RedshiftLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="#527FFF" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M12 3V12" stroke="#527FFF" strokeWidth="2"/>
    <path d="M12 12L20 7.5" stroke="#527FFF" strokeWidth="2"/>
    <path d="M12 12L4 7.5" stroke="#527FFF" strokeWidth="2"/>
  </svg>
);

export const S3Logo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M4 9V15C4 18.5 8 20.5 12 20.5C16 20.5 20 18.5 20 15V9" stroke="#DD344C" strokeWidth="2" strokeLinecap="round"/>
    <ellipse cx="12" cy="7" rx="8" ry="3" stroke="#DD344C" strokeWidth="2"/>
  </svg>
);

// --- TRANSFORMATION ---

export const DbtLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M6 12L12 8L18 12M6 12L12 16L18 12" stroke="#FF694B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 7L12 2L21 7V17L12 22L3 17V7Z" stroke="#FF694B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const AirflowLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" stroke="#00C7D4" strokeWidth="2"/>
    <path d="M12 12L19 5" stroke="#00C7D4" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 12L5 19" stroke="#00C7D4" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 12L19 19" stroke="#00C7D4" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 12L5 5" stroke="#00C7D4" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

// --- PRESENTATION ---

export const TableauLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2V22" stroke="#E8762D" strokeWidth="2" strokeLinecap="round"/>
    <path d="M2 12H22" stroke="#E8762D" strokeWidth="2" strokeLinecap="round"/>
    <path d="M5 9L19 15" stroke="#E8762D" strokeWidth="2" strokeLinecap="round"/>
    <path d="M5 15L19 9" stroke="#E8762D" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export const PowerBILogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="10" width="4" height="10" rx="1" fill="#F2C811"/>
    <rect x="10" y="6" width="4" height="14" rx="1" fill="#F2C811"/>
    <rect x="16" y="3" width="4" height="17" rx="1" fill="#F2C811"/>
  </svg>
);

export const LookerLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="#FFF"/>
    <path d="M8 12L11 15L16 9" stroke="#4285F4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// --- SOURCES ---

export const SalesforceLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M7 16.5C3.5 16.5 2 14.5 2 12C2 9.5 4 8 6 8C6.5 4 10 3 12 3C15 3 17 4.5 18 7C20.5 7.5 22 9.5 22 12C22 15 20 16.5 17 16.5H7Z" stroke="#00A1E0" strokeWidth="2" strokeLinejoin="round"/>
  </svg>
);

export const StripeLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M16 16C16 18.5 14 20 11.5 20C9 20 7 19 7 19M8 4C8 4 10 3 12.5 3C15 3 16 4.5 16 6.5C16 11 8 10 8 14.5C8 16.5 9.5 18 11.5 18" stroke="#635BFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const PostgresLogo = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M17 17L12 22L7 17" stroke="#336791" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 2V22" stroke="#336791" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 6H7C4.23858 6 2 8.23858 2 11C2 13.7614 4.23858 16 7 16H12" stroke="#336791" strokeWidth="2"/>
    <path d="M12 6H17C19.7614 6 22 8.23858 22 11C22 13.7614 19.7614 16 17 16H12" stroke="#336791" strokeWidth="2"/>
  </svg>
);

// Logo mapping for easy lookup
export const LogoMap: Record<string, React.FC<{ className?: string }>> = {
  'Snowflake': SnowflakeLogo,
  'BigQuery': BigQueryLogo,
  'Databricks': DatabricksLogo,
  'Redshift': RedshiftLogo,
  'S3': S3Logo,
  'dbt': DbtLogo,
  'Airflow': AirflowLogo,
  'Tableau': TableauLogo,
  'PowerBI': PowerBILogo,
  'Looker': LookerLogo,
  'Salesforce': SalesforceLogo,
  'Stripe': StripeLogo,
  'Postgres': PostgresLogo,
};
