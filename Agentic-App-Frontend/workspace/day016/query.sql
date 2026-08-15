-- 3. SQL Query to fetch high earners
SELECT 
    name AS Employee_Name, 
    role AS Job_Title, 
    salary AS Annual_Salary
FROM employees
WHERE salary > 75000
ORDER BY salary DESC;
