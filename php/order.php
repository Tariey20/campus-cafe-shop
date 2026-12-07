<?php
function checkDiscount($total) {
    if ($total >= 100) return $total - 10;
    return $total;
}
echo "After discount: " . checkDiscount(120);
?>