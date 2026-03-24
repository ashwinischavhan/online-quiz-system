-- ============================================================
-- Seed Data — Online Quiz System
-- Run AFTER applying the schema / migration
-- ============================================================

-- -----------------------------------------------------------
-- Users (passwords are bcrypt hashes of "password123")
-- -----------------------------------------------------------
INSERT INTO users (id, name, email, password_hash, role) VALUES
    ('a0000000-0000-0000-0000-000000000001', 'Admin User',   'admin@quizapp.com',   '$2b$12$LJ3m4ys3Lk0TSwHiPbOKqu5X0F2B.4GElBqXHOyPJwJmGSRnLmEXi', 'admin'),
    ('a0000000-0000-0000-0000-000000000002', 'Jane Teacher',  'jane@quizapp.com',    '$2b$12$LJ3m4ys3Lk0TSwHiPbOKqu5X0F2B.4GElBqXHOyPJwJmGSRnLmEXi', 'teacher'),
    ('a0000000-0000-0000-0000-000000000003', 'John Student',  'john@quizapp.com',    '$2b$12$LJ3m4ys3Lk0TSwHiPbOKqu5X0F2B.4GElBqXHOyPJwJmGSRnLmEXi', 'student');

-- -----------------------------------------------------------
-- Categories
-- -----------------------------------------------------------
INSERT INTO categories (name, description) VALUES
    ('General Knowledge', 'Questions about the world around us'),
    ('Science',           'Physics, Chemistry, Biology and more');

-- -----------------------------------------------------------
-- Quiz (created by the teacher)
-- -----------------------------------------------------------
INSERT INTO quizzes (id, title, description, created_by, category_id, duration_minutes, is_published) VALUES
    ('b0000000-0000-0000-0000-000000000001',
     'General Knowledge Quiz 1',
     'A fun 5-question GK quiz to test your basics!',
     'a0000000-0000-0000-0000-000000000002',  -- Jane Teacher
     1,  -- General Knowledge
     10,
     TRUE);

-- -----------------------------------------------------------
-- Questions for the quiz
-- -----------------------------------------------------------
INSERT INTO questions (id, quiz_id, question_text, question_type, points, sort_order) VALUES
    ('c0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'What is the capital of France?',      'mcq',        1, 1),
    ('c0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000001', 'The Earth is flat.',                   'true_false',  1, 2),
    ('c0000000-0000-0000-0000-000000000003', 'b0000000-0000-0000-0000-000000000001', 'Which planet is known as the Red Planet?', 'mcq',    1, 3),
    ('c0000000-0000-0000-0000-000000000004', 'b0000000-0000-0000-0000-000000000001', 'Water boils at 100°C at sea level.',   'true_false',  1, 4),
    ('c0000000-0000-0000-0000-000000000005', 'b0000000-0000-0000-0000-000000000001', 'Who wrote "Romeo and Juliet"?',        'mcq',        1, 5);

-- -----------------------------------------------------------
-- Options
-- -----------------------------------------------------------
-- Q1: Capital of France
INSERT INTO options (question_id, option_text, is_correct, sort_order) VALUES
    ('c0000000-0000-0000-0000-000000000001', 'London',  FALSE, 1),
    ('c0000000-0000-0000-0000-000000000001', 'Berlin',  FALSE, 2),
    ('c0000000-0000-0000-0000-000000000001', 'Paris',   TRUE,  3),
    ('c0000000-0000-0000-0000-000000000001', 'Madrid',  FALSE, 4);

-- Q2: Earth is flat (True/False)
INSERT INTO options (question_id, option_text, is_correct, sort_order) VALUES
    ('c0000000-0000-0000-0000-000000000002', 'True',  FALSE, 1),
    ('c0000000-0000-0000-0000-000000000002', 'False', TRUE,  2);

-- Q3: Red Planet
INSERT INTO options (question_id, option_text, is_correct, sort_order) VALUES
    ('c0000000-0000-0000-0000-000000000003', 'Venus',   FALSE, 1),
    ('c0000000-0000-0000-0000-000000000003', 'Mars',    TRUE,  2),
    ('c0000000-0000-0000-0000-000000000003', 'Jupiter', FALSE, 3),
    ('c0000000-0000-0000-0000-000000000003', 'Saturn',  FALSE, 4);

-- Q4: Water boils at 100°C (True/False)
INSERT INTO options (question_id, option_text, is_correct, sort_order) VALUES
    ('c0000000-0000-0000-0000-000000000004', 'True',  TRUE,  1),
    ('c0000000-0000-0000-0000-000000000004', 'False', FALSE, 2);

-- Q5: Romeo and Juliet
INSERT INTO options (question_id, option_text, is_correct, sort_order) VALUES
    ('c0000000-0000-0000-0000-000000000005', 'Charles Dickens',    FALSE, 1),
    ('c0000000-0000-0000-0000-000000000005', 'William Shakespeare', TRUE,  2),
    ('c0000000-0000-0000-0000-000000000005', 'Mark Twain',          FALSE, 3),
    ('c0000000-0000-0000-0000-000000000005', 'Jane Austen',         FALSE, 4);

-- -----------------------------------------------------------
-- Sample quiz attempt (John Student takes the quiz)
-- -----------------------------------------------------------
INSERT INTO quiz_attempts (id, user_id, quiz_id, score, total_points, started_at, completed_at) VALUES
    ('d0000000-0000-0000-0000-000000000001',
     'a0000000-0000-0000-0000-000000000003',  -- John Student
     'b0000000-0000-0000-0000-000000000001',  -- GK Quiz 1
     4, 5,
     NOW() - INTERVAL '15 minutes',
     NOW() - INTERVAL '5 minutes');
