from app.models import Deliverable
from app.routers.admin import DeliverableIn, update_existing_deliverable


def test_editing_uploaded_deliverable_persists_invoice_flag_and_keeps_file_metadata() -> None:
    current = Deliverable(
        id=9,
        project_id=4,
        position=0,
        name="Livraison.pdf",
        kind="pdf",
        size="240 Ko",
        is_invoice=False,
        href=None,
        stored_name="1a2b3c.pdf",
    )
    payload = DeliverableIn(
        id=9,
        name="Facture.pdf",
        kind="zip",
        size="4 Mo",
        isInvoice=True,
        href="https://example.com/replacement",
    )

    update_existing_deliverable(current, position=2, item=payload)

    assert current.position == 2
    assert current.name == "Facture.pdf"
    assert current.is_invoice is True
    # Existing uploaded object metadata must not be replaced by form fields.
    assert current.kind == "pdf"
    assert current.size == "240 Ko"
    assert current.href is None
    assert current.stored_name == "1a2b3c.pdf"


def test_editing_virtual_deliverable_updates_link_metadata() -> None:
    current = Deliverable(
        id=10,
        project_id=4,
        position=0,
        name="Ancien lien",
        kind="link",
        size=None,
        is_invoice=False,
        href="https://example.com/old",
        stored_name=None,
    )
    payload = DeliverableIn(
        id=10,
        name="Document final",
        kind="pdf",
        size="120 Ko",
        isInvoice=False,
        href="https://example.com/final.pdf",
    )

    update_existing_deliverable(current, position=1, item=payload)

    assert current.position == 1
    assert current.name == "Document final"
    assert current.is_invoice is False
    assert current.kind == "pdf"
    assert current.size == "120 Ko"
    assert current.href == "https://example.com/final.pdf"
