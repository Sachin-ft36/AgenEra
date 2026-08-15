#!/bin/bash
# 1. This bash script fetches/generates raw data and saves it.
echo "Starting data generation..."
echo "id,name,role,salary" > raw_data.csv
echo "1,Alice,Engineer,80000" >> raw_data.csv
echo "2,Bob,Manager,95000" >> raw_data.csv
echo "3,Charlie,Designer,70000" >> raw_data.csv
echo "Data generated successfully in raw_data.csv!"
