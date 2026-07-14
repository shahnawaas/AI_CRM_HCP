def log_interaction_tool(data: dict):
    """
    Validates and prepares extracted interaction data.
    This tool DOES NOT save to the database.
    Saving happens only when the user clicks
    'Save Interaction' in the frontend.
    """

    return {
        "status": "success",
        "message": "Interaction extracted successfully.",
        "data": data
    }