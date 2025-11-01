    //   ===============================================================
    //   BAGIAN 3: JAVASCRIPT (FUNGSI)
    //   Semua kode di dalam <script>...</script> ini adalah "otak"nya.
    //   JavaScript membuat kerangka HTML kita menjadi interaktif.
    //   ===============================================================

        // "DOMContentLoaded" memastikan kode JS kita baru berjalan
        // setelah semua kerangka HTML selesai dimuat oleh browser.
        document.addEventListener('DOMContentLoaded', () => {

            // --- 1. MEMILIH ELEMEN HTML ---
            // Kita "pegang" semua elemen penting yang akan kita gunakan
            // agar kita bisa memanipulasinya.
            const todoForm = document.getElementById('todo-form');
            const taskInput = document.getElementById('task-input');
            const dateInput = document.getElementById('date-input');
            const taskList = document.getElementById('task-list');
            const emptyMessage = document.getElementById('empty-message');
            const deleteAllBtn = document.getElementById('delete-all-btn');

            // --- 2. FUNGSI-FUNGSI UTAMA ---

            /**
             * Fungsi untuk menambah tugas baru ke dalam daftar.
             */
            function addTask(taskText, dateText) {
                // 1. Sembunyikan pesan "No task found"
                emptyMessage.classList.add('hidden'); // 'hidden' ada di CSS

                // 2. Buat "kotak" baru (<div>) untuk tugas ini
                const taskItem = document.createElement('div');
                taskItem.classList.add('task-item'); // Memberi class 'task-item' (lihat CSS)

                // 3. Isi "kotak" baru tadi dengan HTML
                // Ini adalah tampilan untuk satu baris tugas
                taskItem.innerHTML = `
                    <span>${taskText}</span>
                    <span>${dateText || 'No date'}</span>
                    <span>Pending</span>
                    <div class="actions">
                        <button class="btn-toggle-status">✔</button>
                        <button class="btn-delete-task">✖</button>
                    </div>
                `;

                // 4. Masukkan "kotak" tugas baru ini ke dalam daftar
                taskList.appendChild(taskItem);
            }

            /**
             * Fungsi untuk mengecek apakah daftar tugas kosong atau tidak.
             * Jika kosong, tampilkan pesan "No task found".
             */
            function checkEmpty() {
                if (taskList.children.length === 0) {
                    emptyMessage.classList.remove('hidden'); // Tampilkan pesan
                } else {
                    emptyMessage.classList.add('hidden'); // Sembunyikan pesan
                }
            }

            /**
             * Fungsi untuk menghapus semua tugas.
             */
            function deleteAllTasks() {
                taskList.innerHTML = ''; // Mengosongkan isi daftar
                checkEmpty(); // Cek lagi (sekarang pasti kosong)
            }

            /**
             * Fungsi yang menangani klik di dalam daftar tugas
             * (misal tombol centang atau silang).
             */
            function handleTaskListClick(event) {
                const clickedElement = event.target; // Elemen apa yang di-klik?
                const taskItem = clickedElement.closest('.task-item'); // Cari "kotak" tugasnya

                // Jika yang diklik adalah tombol "delete" (✖)
                if (clickedElement.classList.contains('btn-delete-task')) {
                    taskItem.remove(); // Hapus "kotak" tugas itu
                }

                // Jika yang diklik adalah tombol "status" (✔)
                if (clickedElement.classList.contains('btn-toggle-status')) {
                    // 'toggle' artinya "jika ada, hapus. jika tidak ada, tambahkan"
                    taskItem.classList.toggle('completed'); // Tambah/hapus class 'completed'
                    
                    // Ubah teks "Pending" jadi "Completed" (atau sebaliknya)
                    const statusSpan = taskItem.children[2]; // Elemen ke-3 (Status)
                    if (taskItem.classList.contains('completed')) {
                        statusSpan.textContent = 'Completed';
                    } else {
                        statusSpan.textContent = 'Pending';
                    }
                }
                
                checkEmpty(); // Cek apakah daftar jadi kosong setelah dihapus
            }


            // --- 3. MENAMBAHKAN EVENT LISTENER ---
            // Kita "mendengarkan" apa yang dilakukan pengguna.

            // Saat form di-submit (tombol "+" diklik)
            todoForm.addEventListener('submit', (event) => {
                event.preventDefault(); // PENTING: Mencegah halaman me-refresh

                // Ambil teks dari input
                const taskText = taskInput.value.trim(); // .trim() menghapus spasi
                const dateText = dateInput.value;

                // Jika input tugas tidak kosong
                if (taskText !== '') {
                    addTask(taskText, dateText); // Panggil fungsi penambah tugas
                    
                    // Kosongkan input lagi
                    taskInput.value = '';
                    dateInput.value = '';
                }
            });

            // Saat tombol "DELETE ALL" diklik
            deleteAllBtn.addEventListener('click', deleteAllTasks);

            // Saat *di dalam* daftar tugas ada yang diklik
            // Ini disebut "Event Delegation", cara canggih untuk
            // memantau tombol yang baru dibuat oleh JS.
            taskList.addEventListener('click', handleTaskListClick);

            // Cek status awal saat halaman baru dimuat
            checkEmpty();
        });