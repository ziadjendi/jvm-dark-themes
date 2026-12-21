package demo.orders

import org.springframework.beans.factory.annotation.Value
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

/**
 * Orders API.
 *
 * @property service looks up and stores orders.
 */
@RestController
@RequestMapping("/api/orders")
class OrderController(
    private val service: OrderService,
    @Value("\${orders.page-size:20}") private val pageSize: Int,
) {
    @GetMapping("/{id}")
    fun find(@PathVariable id: Long): ResponseEntity<OrderView> =
        service.find(id)?.let { ResponseEntity.ok(it.toView()) }
            ?: ResponseEntity.notFound().build()

    @GetMapping
    fun list(@RequestParam status: Status? = null): List<OrderView> =
        service.list(status, limit = pageSize).map { it.toView() }

    private fun Order.toView() = OrderView(
        id = id,
        label = "Order #$id for ${customer.name}",
        state = when (status) {
            Status.NEW -> "waiting"
            Status.PAID, Status.SHIPPED -> "in progress"
            Status.CANCELLED -> "closed"
        },
    )
}

data class OrderView(val id: Long, val label: String, val state: String)

enum class Status { NEW, PAID, SHIPPED, CANCELLED }
