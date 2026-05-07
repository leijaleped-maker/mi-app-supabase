import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://wvzbuohfycigdbztrtxm.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2emJ1b2hmeWNpZ2RienRydHhtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5NDM1MzYsImV4cCI6MjA5MzUxOTUzNn0.CZlXKthMYbGIh23UYuVyEZYB4wnW88sV8EaDr6_38j8'
const supabase = createClient(supabaseUrl, supabaseKey)
async function obtenerEstudiantes() {
 const { data, error } = await supabase
 .from('estudiantes')
 .select('*')
 if (error) {
 console.log('Error:', error)
 } else {
 console.log('Datos:', data)
 }
}
obtenerEstudiantes()