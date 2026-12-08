export function paginate(items, page, limit) {
    const start = (page - 1) * limit;
    return {
        data: items.slice(start, start + limit),
        meta: {
            page,
            limit,
            total: items.length,
            totalPages: Math.ceil(items.length / limit),
        },
    };
}
//# sourceMappingURL=pagination.js.map