from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from .. import crud, schemas

router = APIRouter(
    prefix="/interactions",
    tags=["Interactions"]
)


@router.post("/", response_model=schemas.InteractionResponse)
def create(interaction: schemas.InteractionCreate, db: Session = Depends(get_db)):
    return crud.create_interaction(db, interaction)


@router.get("/", response_model=list[schemas.InteractionResponse])
def read_all(db: Session = Depends(get_db)):
    return crud.get_interactions(db)


@router.get("/{interaction_id}", response_model=schemas.InteractionResponse)
def read_one(interaction_id: int, db: Session = Depends(get_db)):

    interaction = crud.get_interaction(db, interaction_id)

    if interaction is None:
        raise HTTPException(status_code=404, detail="Interaction not found")

    return interaction


@router.put("/{interaction_id}")
def update(interaction_id: int, data: dict, db: Session = Depends(get_db)):

    updated = crud.update_interaction(db, interaction_id, data)

    if updated is None:
        raise HTTPException(status_code=404, detail="Interaction not found")

    return updated


@router.delete("/{interaction_id}")
def delete(interaction_id: int, db: Session = Depends(get_db)):

    success = crud.delete_interaction(db, interaction_id)

    if not success:
        raise HTTPException(status_code=404, detail="Interaction not found")

    return {
        "message": "Interaction deleted successfully"
    }