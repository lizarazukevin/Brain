from django import forms
from django.utils.translation import gettext_lazy as _


class MultipleFileInput(forms.ClearableFileInput):
    """File input widget that renders HTML's multiple attribute."""

    allow_multiple_selected = True


class MultipleFileField(forms.FileField):
    """FileField extension that validates a batch of uploaded files."""

    # Django's Field uses this widget class when constructing form input.
    widget = MultipleFileInput

    def __init__(self, *args, max_files: int, **kwargs):
        # Override + preserve normal field initialization to configure batch-size limit.
        super().__init__(*args, **kwargs)
        self.max_files = max_files

    def clean(self, data, initial=None):
        """Override FileField.clean to validate each uploaded file."""
        files = data if isinstance(data, (list, tuple)) else [data] if data else []

        if len(files) > self.max_files:
            messages = _("Upload at most %d files at a time.") % self.max_files
            raise forms.ValidationError(messages)

        single = super().clean
        return [single(file, initial) for file in files]
