import Swal from "sweetalert2";

export default function useAlert() {
    function confirmAlert() {
        Swal.fire({
            title: "Good job!",
            text: "You clicked the button!",
            icon: "success"
        });

    }

    function doubleAlert() {
        Swal.fire({
            title: "segundo alerta",
            text: "texto do segundo alerta",
            icon: "question"
        }).then((result) => {
            Swal.fire({
                position: 'top-end',
                toast: true,
                icon: 'success',
                title: 'produto adicionado',
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true,

            });
        });
    }
    return { confirmAlert, doubleAlert };
}