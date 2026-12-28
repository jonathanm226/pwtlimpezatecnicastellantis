// config.js
const SUPABASE_URL = 'https://doecoosuqibzdsyadsyg.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRvZWNvb3N1cWliemRzeWFkc3lnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk5MjQwMDAsImV4cCI6MjEwNTUwMDAwMH0.M2-NrLZQv-DqTtsIp4DbFHzgTjUENCA5X1ZPdDlmhPQ';

const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const TABLES = {
    ATIVIDADES: 'limpeza_tecnica_pwt_banco_atividades',
    PROGRAMACOES: 'limpeza_tecnica_pwt_programacoes_diarias',
    SOLICITACOES: 'limpeza_tecnica_pwt_solicitacoes_clientes'
};

const REGRAS = {
    LIDERES_POR_TURNO: {
        '1º Turno': 'Jorcilei Barbosa',
        '2º Turno': 'Izaquiane Leopoldino'
    }
};

function formatarDataBR(dataISO) {
    if (!dataISO) return '-';
    const d = dataISO.split('T')[0].split('-');
    return d.length === 3 ? `${d[2]}/${d[1]}/${d[0]}` : dataISO;
}

function formatarDataHoraBR(iso) {
    if (!iso) return '-';
    return new Date(iso).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
}

function hojeISO() {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    return new Date(now - offset).toISOString().split('T')[0];
}