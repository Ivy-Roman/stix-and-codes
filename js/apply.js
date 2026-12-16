// Stix and Codes - /apply page logic
//
// Reads the role from ?role= in the URL, shows the matching job description
// and extra questions, validates the form, and submits it to the Apps
// Script web app below as JSON.
(function () {
  // ---------------------------------------------------------------------
  // Paste your deployed Apps Script web app URL here, then redeploy the
  // site. See apps-script/SETUP.md for how to get this URL.
  // ---------------------------------------------------------------------
  var WEBAPP_URL =
    "https://script.google.com/macros/s/AKfycbyjqYddIuGXhdkyLhO-JL_8fPy3plvK9RuPROTVtCEfgWZOk0MibAO5XqnqhJV2yLU_yQ/exec";

  function init() {
    var form = document.getElementById("apply-form");
    if (!form) return;

    var jdClosed = document.getElementById("jd-closed");
    var jdClosedTitle = document.getElementById("jd-closed-title");
    var jdClosedText = document.getElementById("jd-closed-text");
    var jdBody = document.getElementById("jd-body");
    var formSection = document.getElementById("apply-form-section");
    var extraFieldsCard = document.getElementById("extra-fields-card");
    var extraFieldsContainer = document.getElementById(
      "extra-fields-container",
    );
    var submitBtn = document.getElementById("apply-submit-btn");
    var formLevelError = document.getElementById("form-level-error");
    var successBlock = document.getElementById("apply-success");
    var successText = document.getElementById("apply-success-text");

    var currentRole = null;
    var submitting = false;

    // --- Pill-style checkbox/radio toggle (matches book-trial.js) -------
    function wireOnePillOption(label) {
      if (label.dataset.wired) return;
      label.dataset.wired = "1";
      var input = label.querySelector("input");
      if (!input) return;
      input.addEventListener("change", function () {
        var group = label.closest(".pill-options");
        if (input.type === "radio" && group) {
          group.querySelectorAll(".pill-option").forEach(function (l) {
            l.classList.remove("is-checked");
          });
        }
        label.classList.toggle("is-checked", input.checked);
      });
    }
    function wirePillOptions(root) {
      root.querySelectorAll(".pill-option").forEach(wireOnePillOption);
    }

    function showGenericNotice(title, html) {
      jdClosedTitle.textContent = title;
      jdClosedText.innerHTML = html;
      jdClosed.hidden = false;
      jdBody.hidden = true;
      formSection.hidden = true;
    }

    function hideNotice() {
      jdClosed.hidden = true;
    }

    // --- Job description --------------------------------------------------
    function fillList(ul, items) {
      ul.innerHTML = "";
      items.forEach(function (text) {
        var li = document.createElement("li");
        li.innerHTML =
          '<div class="role-skill-dot-wrap"><div class="role-skill-dot"></div></div>' +
          '<div class="role-skill-text"></div>';
        li.querySelector(".role-skill-text").textContent = text;
        ul.appendChild(li);
      });
    }

    function renderJobDescription(role) {
      document.getElementById("jd-title").textContent = role.title;
      document.getElementById("jd-about").textContent = role.about;
      document.getElementById("jd-how-to-apply").textContent = role.howToApply;
      fillList(document.getElementById("jd-will-do"), role.whatYouWillDo);
      fillList(document.getElementById("jd-need"), role.whatYouNeed);

      var isNarrow = window.innerWidth <= 640;
      jdBody.querySelectorAll("details.jd-collapse").forEach(function (d) {
        d.open = !isNarrow;
      });
    }

    // --- Extra (role-specific) fields --------------------------------------
    function fieldLabelHtml(field) {
      return (
        field.label + (field.required ? ' <span class="required">*</span>' : "")
      );
    }

    function renderExtraField(field) {
      var wrap = document.createElement("div");

      if (field.type === "select") {
        wrap.className = "field";
        wrap.style.marginBottom = "20px";
        var selLabel = document.createElement("span");
        selLabel.className = "field-label";
        selLabel.innerHTML = fieldLabelHtml(field);
        var sel = document.createElement("select");
        sel.id = field.name;
        sel.name = field.name;
        if (field.required) sel.required = true;
        var placeholderOpt = document.createElement("option");
        placeholderOpt.value = "";
        placeholderOpt.textContent = "Select one";
        sel.appendChild(placeholderOpt);
        field.options.forEach(function (optText) {
          var o = document.createElement("option");
          o.value = optText;
          o.textContent = optText;
          sel.appendChild(o);
        });
        var err = document.createElement("span");
        err.className = "field-error";
        err.id = "err-" + field.name;
        wrap.appendChild(selLabel);
        wrap.appendChild(sel);
        wrap.appendChild(err);
        return wrap;
      }

      if (field.type === "text" || field.type === "textarea") {
        wrap.className = "field";
        wrap.style.marginBottom = "20px";
        var tLabel = document.createElement("span");
        tLabel.className = "field-label";
        tLabel.innerHTML = fieldLabelHtml(field);
        var control =
          field.type === "text"
            ? document.createElement("input")
            : document.createElement("textarea");
        if (field.type === "text") control.type = "text";
        else control.rows = 3;
        control.id = field.name;
        control.name = field.name;
        if (field.required) control.required = true;
        if (field.placeholder) control.placeholder = field.placeholder;
        var err2 = document.createElement("span");
        err2.className = "field-error";
        err2.id = "err-" + field.name;
        wrap.appendChild(tLabel);
        wrap.appendChild(control);
        wrap.appendChild(err2);
        return wrap;
      }

      if (field.type === "yesno") {
        wrap.style.marginBottom = "20px";
        var ynLabel = document.createElement("span");
        ynLabel.className = "field-label";
        ynLabel.style.display = "block";
        ynLabel.style.marginBottom = "12px";
        ynLabel.innerHTML = fieldLabelHtml(field);
        var ynOptions = document.createElement("div");
        ynOptions.className = "pill-options";
        ["Yes", "No"].forEach(function (optVal) {
          var pl = document.createElement("label");
          pl.className = "pill-option";
          pl.innerHTML =
            '<input type="radio" name="' +
            field.name +
            '" value="' +
            optVal +
            '"><span>' +
            optVal +
            "</span>";
          ynOptions.appendChild(pl);
        });
        var ynErr = document.createElement("span");
        ynErr.className = "checkbox-group-error";
        ynErr.id = "err-" + field.name;
        wrap.appendChild(ynLabel);
        wrap.appendChild(ynOptions);
        wrap.appendChild(ynErr);
        return wrap;
      }

      if (field.type === "checkboxGroup") {
        wrap.style.marginBottom = "20px";
        var cgLabel = document.createElement("span");
        cgLabel.className = "field-label";
        cgLabel.style.display = "block";
        cgLabel.style.marginBottom = "6px";
        cgLabel.innerHTML = fieldLabelHtml(field);
        wrap.appendChild(cgLabel);
        if (field.hint) {
          var hint = document.createElement("div");
          hint.className = "field-hint";
          hint.style.marginBottom = "12px";
          hint.textContent = field.hint;
          wrap.appendChild(hint);
        }
        var otherInput = null;
        field.groups.forEach(function (group) {
          var groupBlock = document.createElement("div");
          groupBlock.className = "checkbox-group-block";
          var groupLabel = document.createElement("span");
          groupLabel.className = "checkbox-group-label";
          groupLabel.textContent = group.label;
          var opts = document.createElement("div");
          opts.className = "pill-options";
          group.options.forEach(function (optText) {
            var pl = document.createElement("label");
            pl.className = "pill-option";
            var isOther = field.allowOther && optText === "Other";
            pl.innerHTML =
              '<input type="checkbox" name="' +
              field.name +
              '" value="' +
              optText +
              '"><span>' +
              optText +
              "</span>";
            if (isOther) {
              var cb = pl.querySelector("input");
              cb.addEventListener("change", function () {
                if (otherInput) otherInput.hidden = !cb.checked;
              });
            }
            opts.appendChild(pl);
          });
          groupBlock.appendChild(groupLabel);
          groupBlock.appendChild(opts);
          wrap.appendChild(groupBlock);
        });
        if (field.allowOther) {
          otherInput = document.createElement("input");
          otherInput.type = "text";
          otherInput.className = "field-inline-other";
          otherInput.id = field.name + "_other_text";
          otherInput.name = field.name + "_other_text";
          otherInput.placeholder = "Tell us which one";
          otherInput.hidden = true;
          wrap.appendChild(otherInput);
        }
        var cgErr = document.createElement("span");
        cgErr.className = "checkbox-group-error";
        cgErr.id = "err-" + field.name;
        wrap.appendChild(cgErr);
        return wrap;
      }

      return wrap;
    }

    function renderExtraFields(role) {
      extraFieldsContainer.innerHTML = "";
      (role.extraFields || []).forEach(function (field) {
        extraFieldsContainer.appendChild(renderExtraField(field));
      });
      extraFieldsCard.hidden = (role.extraFields || []).length === 0;
      wirePillOptions(extraFieldsContainer);
    }

    // --- Rendering the role this page is for ---------------------------
    function selectRole(role) {
      currentRole = role;
      hideNotice();
      renderJobDescription(role);
      jdBody.hidden = false;
      formSection.hidden = false;

      var expLabel = document.getElementById("exp-field-label");
      if (expLabel) expLabel.textContent = role.fieldLabel;

      renderExtraFields(role);
    }

    var startBtn = document.getElementById("start-application-btn");
    if (startBtn) {
      startBtn.addEventListener("click", function () {
        formSection.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    // --- Resolve the role from the URL (no dropdown, each role has its own link) ---
    function applyInitialStateFromUrl() {
      var params = new URLSearchParams(window.location.search);
      var requestedId = params.get("role");

      if (!requestedId) {
        showGenericNotice(
          "Pick a role to apply",
          'Head over to our <a href="/careers">careers page</a> and click Apply on the role you want.',
        );
        return;
      }

      var role = window.stixFindRole(requestedId);
      if (!role) {
        showGenericNotice(
          "We couldn't find that role",
          'See <a href="/careers">all open roles</a>.',
        );
        return;
      }

      if (!window.stixRoleIsOpen(role)) {
        showGenericNotice(
          "This role is closed",
          "We're no longer accepting applications for " +
            role.title +
            '. Have a look at <a href="/careers">our other open roles</a>.',
        );
        return;
      }

      selectRole(role);
    }

    wirePillOptions(document);
    applyInitialStateFromUrl();

    // --- Validation ------------------------------------------------------
    function isValidEmail(v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    }
    function isValidUrl(v) {
      return /^https?:\/\/\S+$/i.test(v);
    }
    function val(name) {
      var el = document.getElementById(name);
      return el ? el.value.trim() : "";
    }
    function setError(name, msg, useBorder) {
      var errEl = document.getElementById("err-" + name);
      if (errEl) errEl.textContent = msg;
      if (useBorder !== false) {
        var input = document.getElementById(name);
        var fieldWrap = input && input.closest(".field");
        if (fieldWrap) fieldWrap.classList.add("has-error");
      }
      return false;
    }
    function clearAllErrors() {
      form
        .querySelectorAll(".field-error, .checkbox-group-error")
        .forEach(function (e) {
          e.textContent = "";
        });
      form.querySelectorAll(".field.has-error").forEach(function (e) {
        e.classList.remove("has-error");
      });
    }

    function validateExtraField(field, extra) {
      var ok = true;
      if (field.type === "select") {
        var selVal = document.getElementById(field.name).value;
        extra[field.name] = selVal;
        if (field.required && !selVal)
          ok = setError(field.name, "Please choose one.") && ok;
      } else if (field.type === "text" || field.type === "textarea") {
        var v = val(field.name);
        extra[field.name] = v;
        if (field.required && !v)
          ok = setError(field.name, "This field is required.") && ok;
      } else if (field.type === "yesno") {
        var checked = form.querySelector(
          'input[name="' + field.name + '"]:checked',
        );
        extra[field.name] = checked ? checked.value : "";
        if (field.required && !checked)
          ok = setError(field.name, "Please choose yes or no.", false) && ok;
      } else if (field.type === "checkboxGroup") {
        var boxes = form.querySelectorAll(
          'input[name="' + field.name + '"]:checked',
        );
        var values = Array.prototype.map.call(boxes, function (b) {
          return b.value;
        });
        extra[field.name] = values;
        if (field.allowOther && values.indexOf("Other") !== -1) {
          extra[field.name + "_other_text"] = val(field.name + "_other_text");
        }
        if (field.required && values.length === 0) {
          ok = setError(field.name, "Please select at least one.", false) && ok;
        }
      }
      return ok;
    }

    function validateAndBuildPayload() {
      clearAllErrors();
      var ok = true;

      var fullName = val("full_name");
      if (!fullName)
        ok = setError("full_name", "Please enter your full name.") && ok;

      var email = val("email");
      if (!email) ok = setError("email", "Please enter your email.") && ok;
      else if (!isValidEmail(email))
        ok = setError("email", "Please enter a valid email address.") && ok;

      var phone = val("phone");
      if (!phone)
        ok =
          setError("phone", "Please enter a phone or WhatsApp number.") && ok;

      var location = val("location");
      if (!location)
        ok = setError("location", "Please enter your city and country.") && ok;

      var cvLink = val("cv_link");
      if (!cvLink)
        ok =
          setError("cv_link", "Please add a link to your CV or resume.") && ok;
      else if (!isValidUrl(cvLink))
        ok =
          setError(
            "cv_link",
            "Please enter a valid link starting with http:// or https://",
          ) && ok;

      var linkedin = val("linkedin");
      if (linkedin && !isValidUrl(linkedin))
        ok =
          setError(
            "linkedin",
            "Please enter a valid link starting with http:// or https://",
          ) && ok;

      var portfolioRaw = val("portfolio_links");
      var portfolioLinks = portfolioRaw
        .split(/[\n,]+/)
        .map(function (s) {
          return s.trim();
        })
        .filter(function (s) {
          return s.length > 0;
        });
      var validPortfolioLinks = portfolioLinks.filter(isValidUrl);
      if (validPortfolioLinks.length === 0)
        ok =
          setError(
            "portfolio_links",
            "Please add at least one valid link, starting with http:// or https://",
          ) && ok;

      var experienceYears = val("experience_years");
      if (!experienceYears)
        ok = setError("experience_years", "Please choose one.") && ok;

      var experienceDescription = val("experience_description");
      if (!experienceDescription)
        ok =
          setError("experience_description", "This field is required.") && ok;

      var teachingExperience = val("teaching_experience");
      if (!teachingExperience)
        ok = setError("teaching_experience", "This field is required.") && ok;

      var lagosChecked = form.querySelector(
        'input[name="lagos_availability"]:checked',
      );
      if (!lagosChecked)
        ok = setError("lagos_availability", "Please choose one.", false) && ok;

      var whyStix = val("why_stix");
      if (!whyStix)
        ok = setError("why_stix", "Please tell us why Stix and Codes.") && ok;

      var additionalNotes = val("additional_notes");

      var extra = {};
      if (currentRole) {
        (currentRole.extraFields || []).forEach(function (field) {
          if (!validateExtraField(field, extra)) ok = false;
        });
      }

      if (!ok) return null;

      return {
        role: currentRole.id,
        full_name: fullName,
        email: email,
        phone: phone,
        location: location,
        cv_link: cvLink,
        linkedin: linkedin,
        portfolio_links: validPortfolioLinks.join("\n"),
        experience_years: experienceYears,
        experience_description: experienceDescription,
        teaching_experience: teachingExperience,
        lagos_availability: lagosChecked.value,
        why_stix: whyStix,
        additional_notes: additionalNotes,
        extra: extra,
        page_url: window.location.href,
        website: val("website"),
      };
    }

    // --- Submit ---------------------------------------------------------
    function resetSubmitButton() {
      submitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit application";
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (submitting) return;

      formLevelError.textContent = "";

      if (!currentRole) {
        formLevelError.textContent =
          "Please pick a role from our careers page before applying.";
        return;
      }

      var payload = validateAndBuildPayload();
      if (!payload) {
        var firstError = form.querySelector(
          ".field.has-error input, .field.has-error select, .field.has-error textarea",
        );
        if (firstError)
          firstError.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      submitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";

      fetch(WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      })
        .then(function (res) {
          return res.json();
        })
        .then(function (data) {
          if (data && data.ok) {
            successText.textContent =
              "Thanks for applying for the " +
              currentRole.title +
              " role. Shortlisted candidates will be contacted after applications close on 7 January.";
            form.hidden = true;
            successBlock.hidden = false;
            successBlock.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            formLevelError.textContent =
              (data && data.error) ||
              "Something went wrong. Please try again or email us at info@stixandcodes.com.";
            resetSubmitButton();
          }
        })
        .catch(function () {
          formLevelError.textContent =
            "Something went wrong. Please try again or email us at info@stixandcodes.com.";
          resetSubmitButton();
        });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
