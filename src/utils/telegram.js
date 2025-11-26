'use client';

// Telegram Web App initializer
export function initTelegramWebApp() {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
    const tg = window.Telegram.WebApp;
    
    // Expand the app to full height
    tg.expand();
    
    // Enable closing confirmation
    tg.enableClosingConfirmation();
    
    // Set theme colors
    tg.setHeaderColor('#2563eb'); // blue-600
    tg.setBackgroundColor('#ffffff'); // white
    
    return tg;
  }
  
  return null;
}

// Get Telegram user data
export function getTelegramUser() {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
    return window.Telegram.WebApp.initDataUnsafe?.user || null;
  }
  return null;
}

// Show Telegram alert
export function showTelegramAlert(message) {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
    window.Telegram.WebApp.showAlert(message);
  } else {
    alert(message);
  }
}

// Show Telegram confirm
export function showTelegramConfirm(message, callback) {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
    window.Telegram.WebApp.showConfirm(message, callback);
  } else {
    if (confirm(message)) {
      callback(true);
    } else {
      callback(false);
    }
  }
}

