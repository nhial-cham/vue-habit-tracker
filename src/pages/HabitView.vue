<script setup>
// Import the vue.js function to manage the page
import { ref, computed, watch } from 'vue';
// Import the pages components
import HabitCard from "../components/HabitCard.vue";
import HabitForm from "../components/HabitForm.vue";
import StatsCard from "../components/StatsCard.vue";
// Import the Page CSS styles
import "../styles/HabitView.css";

// Define the variable reference (data type)
const habits = ref (
    [
        {
            id: 1,
            name: "Morning Run",
            category: "Fitness",
            priority: "High",
            completed: true
        },
        {
            id: 2,
            name: "Reading Book",
            category: "Learning",
            priority: "Medium",
            completed: false
        }
    ]
);

const addHabit = (habit) => {
    habits.value.push({...habit, id: Date.now()});    
    };

    const toggleHabit = (id) => {
        const habit = habits.value.find(item => item.id === id);

        habit.completed = !habit.completed;
    };

    const total = computed(() => habits.value.length);

    const  completed = computed(() => habits.value.filter(h => h.completed).length);

    const pending = computed(() => total.value - completed.value);

    watch(habits, () => {console.log("habits updated");}, { deep: true });

</script>

<template>
    <div class="container">
        <header class="hero">
            <h1>Smart Habit Tracker</h1>
            <p>Buld better habits everyday</p>

        </header>

        <section class="stats-grid">

             <StatsCard title="Total" :value="total" />
             <StatsCard title="Completed" :value="Commpleted" />
            <StatsCard title="Pending" :value="pending" />

        </section>

        <HabitForm @create="addHabit" />

        <section class="habits-grid">
            <HabitCard
                v-for="habit in habits"
                :key="habit.id"
                :habit="habit"
                @toggle="toggleHaabit"
            />

        </section>
    </div>
    
</template>