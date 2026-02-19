use std::sync::Mutex;

static COUNT: Mutex<u32> = Mutex::new(0);

#[tauri::command]
pub fn my_custom_command() -> String {
    let mut count = COUNT.lock().unwrap();
    *count += 1;
    format!("Hello Bun! Count: {}", *count)
}
