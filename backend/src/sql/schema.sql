-- Extensão para UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Tabela de Serviços
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    icon VARCHAR(50) NOT NULL, -- nome do ícone (ex: 'solar-power')
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabela de Relatórios (Privados/Públicos)
CREATE TABLE reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    file_url TEXT NOT NULL,
    summary TEXT,
    year INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'published', -- published, draft
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabela de Projetos
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL, -- Ex: Luanda, Benguela
    capacity_mw DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) NOT NULL, -- 'Em andamento', 'Concluído'
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Blog Posts
CREATE TABLE blog_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    author VARCHAR(100) DEFAULT 'Equipe Renovaluz',
    image_url TEXT,
    published_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Mensagens de Contato
CREATE TABLE contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    subject VARCHAR(200),
    message TEXT NOT NULL,
    ip_address VARCHAR(45),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Assinantes (Newsletter)
CREATE TABLE subscribers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ÍNDICES PARA PERFORMANCE
CREATE INDEX idx_services_active ON services(active);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_blog_published ON blog_posts(published_at DESC);

-- SEED DATA (DADOS REAIS PARA RENOVALUZ)
INSERT INTO services (title, description, icon) VALUES
('Energia Solar Residencial', 'Sistemas fotovoltaicos completos para residências em Luanda e províncias.', 'sunny'),
('Soluções Corporativas', 'Eficiência energética para grandes empresas e indústrias angolanas.', 'business'),
('Manutenção Técnica', 'Equipe especializada 24/7 para manutenção de painéis e inversores.', 'build');

INSERT INTO projects (name, location, capacity_mw, status, image_url) VALUES
('Parque Solar Benguela I', 'Benguela', 15.5, 'Concluído', 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800'),
('Projeto Luanda Verde', 'Luanda Sul', 5.2, 'Em andamento', 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800');

INSERT INTO blog_posts (title, content, author) VALUES
('O Futuro da Energia em Angola', 'Angola possui um potencial solar incrível ainda inexplorado...', 'Eng. Mateus Silva'),
('Como economizar 40% na conta de luz', 'Dicas práticas de eficiência energética para sua casa...', 'Renovaluz Team');

INSERT INTO reports (title, file_url, summary, year) VALUES
('Relatório de Sustentabilidade 2024', 'https://example.com/relatorio2024.pdf', 'Análise completa do impacto ambiental.', 2024),
('Balanço Energético Q1', 'https://example.com/q1_2025.pdf', 'Resultados do primeiro trimestre.', 2025);