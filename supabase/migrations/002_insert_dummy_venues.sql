-- Insert 10 dummy venues in NYC with all required fields

INSERT INTO venues (name, address, city, state) VALUES
('The Bowery Ballroom', '6 Delancey St', 'New York', 'NY'),
('Brooklyn Bowl', '61 Wythe Ave', 'Brooklyn', 'NY'),
('Terminal 5', '610 W 56th St', 'New York', 'NY'),
('Mercury Lounge', '217 E Houston St', 'New York', 'NY'),
('Music Hall of Williamsburg', '66 N 6th St', 'Brooklyn', 'NY'),
('Rough Trade NYC', '64 N 9th St', 'Brooklyn', 'NY'),
('Baby''s All Right', '146 Broadway', 'Brooklyn', 'NY'),
('The Stone Pony', '913 Ocean Ave', 'Asbury Park', 'NJ'),
('Irving Plaza', '17 Irving Pl', 'New York', 'NY'),
('Elsewhere', '599 Johnson Ave', 'Brooklyn', 'NY')
ON CONFLICT DO NOTHING;

