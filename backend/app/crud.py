from sqlalchemy.orm import Session
from . import models, schemas


def create_interaction(db: Session, interaction: schemas.InteractionCreate):

    db_interaction = models.Interaction(
        hcp_name=interaction.hcp_name,
        interaction_type=interaction.interaction_type,
        interaction_date=interaction.interaction_date,
        attendees=interaction.attendees,
        discussion=interaction.discussion,
        summary=interaction.summary,
        topics_discussed=interaction.topics_discussed,
        resources_shared=interaction.resources_shared,
        follow_up_actions=interaction.follow_up_actions,
        sentiment=interaction.sentiment,
    )

    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)

    return db_interaction


def get_interactions(db: Session):
    return db.query(models.Interaction).all()


def get_interaction(db: Session, interaction_id: int):
    return (
        db.query(models.Interaction)
        .filter(models.Interaction.id == interaction_id)
        .first()
    )


def update_interaction(db: Session, interaction_id: int, data):

    interaction = get_interaction(db, interaction_id)

    if not interaction:
        return None

    for key, value in data.items():
        setattr(interaction, key, value)

    db.commit()
    db.refresh(interaction)

    return interaction


def delete_interaction(db: Session, interaction_id: int):

    interaction = get_interaction(db, interaction_id)

    if not interaction:
        return False

    db.delete(interaction)
    db.commit()

    return True